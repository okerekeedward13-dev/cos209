"""Extract full text from .pptx files using only the stdlib (zipfile + xml).
Usage: python extract_pptx.py <file.pptx> <out.txt>
"""
import sys, zipfile, re
from xml.etree import ElementTree as ET

A = '{http://schemas.openxmlformats.org/drawingml/2006/main}'
P = '{http://schemas.openxmlformats.org/presentationml/2006/main}'
R = '{http://schemas.openxmlformats.org/officeDocument/2006/relationships}'
PR = '{http://schemas.openxmlformats.org/package/2006/relationships}'
MC = '{http://schemas.openxmlformats.org/markup-compatibility/2006}'

def para_text(p):
    parts = []
    for node in p.iter():
        if node.tag == f'{A}t':
            parts.append(node.text or '')
        elif node.tag == f'{A}br':
            parts.append('\n')
    return ''.join(parts).strip()

def shape_body(sp):
    tx = sp.find(f'{P}txBody')
    if tx is None:
        return []
    out = []
    for p in tx.findall(f'{A}p'):
        t = para_text(p)
        if t:
            out.append(t)
    return out

def shape_name(sp):
    n = sp.find(f'.//{P}cNvPr')
    return n.get('name') if n is not None else ''

def indent_of(sp):
    """Vertical offset of shape, used to order text top-to-bottom."""
    xfrm = sp.find(f'{P}spPr/{A}xfrm')
    if xfrm is None:
        xfrm = sp.find(f'.//{A}xfrm')
    if xfrm is None:
        return 0, 0
    off = xfrm.find(f'{A}off')
    ext = xfrm.find(f'{A}ext')
    y = int(off.get('y', 0)) if off is not None else 0
    x = int(off.get('x', 0)) if off is not None else 0
    return y, x

def collect(tree, lines, imgs):
    """Walk spTree in document order (iter yields each element once)."""
    for el in tree.iter():
        if el.tag == f'{P}sp':
            txts = shape_body(el)
            if txts:
                name = shape_name(el)
                if name and not re.match(r'^(TextBox|Title|Subtitle|Content Placeholder|Rectangle|Shape \d+)', name):
                    lines.append(f'[{name}]')
                for t in txts:
                    lines.append(t)
        elif el.tag == f'{P}graphicFrame':
            tbl = el.find(f'.//{A}tbl')
            if tbl is not None:
                lines.append('[TABLE]')
                for tr in tbl.findall(f'{A}tr'):
                    cells = []
                    for tc in tr.findall(f'{A}tc'):
                        ctexts = []
                        for p in tc.iter(f'{A}p'):
                            parts = []
                            for node in p.iter():
                                if node.tag == f'{A}t':
                                    parts.append(node.text or '')
                                elif node.tag == f'{A}br':
                                    parts.append(' / ')
                            t2 = ''.join(parts).strip()
                            if t2:
                                ctexts.append(t2)
                        cells.append(' '.join(ctexts))
                    if any(cells):
                        lines.append(' | '.join(cells))
                lines.append('[/TABLE]')
        elif el.tag == f'{P}pic':
            blip = el.find(f'.//{A}blip')
            if blip is not None:
                rid = blip.get(f'{R}embed')
                y, x = indent_of(el)
                imgs.append((y, x, rid))
                lines.append(f'[IMAGE rid={rid} y={y} x={x}]')

def slide_notes(z, slide_name):
    try:
        rels = z.read(f'ppt/slides/_rels/{slide_name}.rels').decode('utf8', 'ignore')
    except KeyError:
        return []
    m = re.findall(r'Target="([^"]*notesSlide[^"]*)"', rels)
    if not m:
        return []
    tgt = m[0].replace('../', 'ppt/')
    try:
        root = ET.fromstring(z.read(tgt))
    except KeyError:
        return []
    out = []
    for sp in root.iter(f'{P}sp'):
        out.extend(shape_body(sp))
    return out

def main():
    src, out = sys.argv[1], sys.argv[2]
    z = zipfile.ZipFile(src)
    pres = ET.fromstring(z.read('ppt/presentation.xml'))
    rels = ET.fromstring(z.read('ppt/_rels/presentation.xml.rels'))
    rmap = {r.get('Id'): r.get('Target') for r in rels.findall(f'{PR}Relationship')}
    order = []
    sldIdLst = pres.find(f'{P}sldIdLst')
    if sldIdLst is not None:
        for s in sldIdLst.findall(f'{P}sldId'):
            t = rmap.get(s.get(f'{R}id'), '').replace('../', 'ppt/')
            if not t.startswith('ppt/'):
                t = 'ppt/' + t
            order.append(t.split('/')[-1])
    if not order:
        order = sorted([n for n in z.namelist() if re.match(r'ppt/slides/slide\d+\.xml$', n)],
                       key=lambda n: int(re.search(r'(\d+)', n.split('/')[-1]).group(1)))

    res = [f'FILE: {src}', f'SLIDES: {len(order)}', '=' * 70, '']
    for i, sname in enumerate(order, 1):
        res.append(f'\n----- SLIDE {i} ({sname}) -----')
        root = ET.fromstring(z.read(f'ppt/slides/{sname}'))
        tree = root.find(f'{P}cSld/{P}spTree')
        lines, imgs = [], []
        if tree is not None:
            collect(tree, lines, imgs)
        res.extend(lines)
        notes = slide_notes(z, sname)
        if notes:
            res.append('[NOTES]')
            res.extend(notes)
    with open(out, 'w', encoding='utf8') as f:
        f.write('\n'.join(res))
    print(f'{src} -> {out} ({len(order)} slides, {len(res)} lines)')

if __name__ == '__main__':
    main()
