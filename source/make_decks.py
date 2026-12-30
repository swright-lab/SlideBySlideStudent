"""Rebuilds the three PowerPoint files in downloads/. Needs: pip install python-pptx
Run from the site folder:  python source/make_decks.py"""
import copy,os
from pptx import Presentation
from pptx.util import Inches,Pt,Emu
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN,MSO_ANCHOR
from pptx.oxml.ns import qn
TEAL,CREAM,RUST,GOLD='103C3F','FFF9EC','9B3E1C','FFCF79'
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
ALT='A fox in a green coat looks over his shoulder and tucks a letter into his coat.'
def base(title):
    p=Presentation();old=p.slide_width;p.slide_width,p.slide_height=Inches(13.333),Inches(7.5)
    k=p.slide_width/old
    keep={'Title Slide','Title and Content','Title Only','Blank'}
    for l in list(p.slide_layouts):
        if l.name not in keep:p.slide_layouts.remove(l)
    for part in [p.slide_master,*p.slide_layouts]:
        for s in part.placeholders:
            if s._element.spPr.find(qn('a:xfrm')) is not None:s.left,s.width=int(s.left*k),int(s.width*k)
            if s.placeholder_format.type==1 or 'Title' in s.name:
                for ap in s._element.iter(qn('a:bodyPr')):ap.set('anchor','ctr')
    # theme: Arial and the lesson colors, so new slides match
    from lxml import etree
    th=next(r.target_part for r in p.slide_master.part.rels.values() if r.reltype.endswith('/theme'))
    t=etree.fromstring(th.blob);ns={'a':'http://schemas.openxmlformats.org/drawingml/2006/main'}
    for f in t.findall('.//a:fontScheme/*/a:latin',ns):f.set('typeface','Arial')
    for tag,c in dict(dk2=TEAL,lt2=CREAM,accent1=TEAL,accent2=GOLD,accent3=RUST,accent4='17A398',accent5='8B4FC9',accent6='E0447C',hlink='0E6F67').items():
        e=t.find('.//a:clrScheme/a:'+tag,ns)
        for c0 in list(e):e.remove(c0)
        etree.SubElement(e,qn('a:srgbClr')).set('val',c)
    th._blob=etree.tostring(t,xml_declaration=True,encoding='UTF-8',standalone=True)
    p.core_properties.title=title;p.core_properties.author='Slide by Slide';return p
def bg(s,c):s.background.fill.solid();s.background.fill.fore_color.rgb=RGBColor.from_string(c)
def put(sh,paras,x,y,w,h,anchor=MSO_ANCHOR.TOP):
    sh.left,sh.top,sh.width,sh.height=[Inches(v) for v in (x,y,w,h)]
    tf=sh.text_frame;tf.word_wrap=True;tf.vertical_anchor=anchor
    for i,(t,size,bold,color) in enumerate(paras):
        q=tf.paragraphs[0] if i==0 else tf.add_paragraph()
        q.alignment=PP_ALIGN.LEFT;q.space_after=Pt(14)
        pPr=q._p.get_or_add_pPr();pPr.set('marL','0');pPr.set('indent','0')
        if pPr.find(qn('a:buNone')) is None:pPr.append(pPr.makeelement(qn('a:buNone'),{}))
        r=q.add_run();r.text=t;r.font.size=Pt(size);r.font.bold=bold;r.font.color.rgb=RGBColor.from_string(color)
def slide(p,color,title,tc,body,notes,tbox=(.95,.55,11.4,1.15),bbox=(.95,1.95,11.4,3.7),layout='Title and Content',tsize=44):
    s=p.slides.add_slide(next(l for l in p.slide_layouts if l.name==layout));bg(s,color)
    put(s.shapes.title,[(title,tsize,True,tc)],*tbox,anchor=MSO_ANCHOR.MIDDLE)
    if body:
        ph=[x for x in s.placeholders if x.placeholder_format.idx==1]
        put(ph[0] if ph else s.shapes.add_textbox(0,0,1,1),body,*bbox)
    s.notes_slide.notes_text_frame.text=notes;return s
def button(s,label,x,y,w,h,fill,color,size=24):
    b=s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE,*[Inches(v) for v in (x,y,w,h)]);b.name='Button: '+label
    b.adjustments[0]=.12;b.fill.solid();b.fill.fore_color.rgb=RGBColor.from_string(fill);b.line.fill.background();b.shadow.inherit=False
    tf=b.text_frame;tf.word_wrap=True;tf.vertical_anchor=MSO_ANCHOR.MIDDLE;q=tf.paragraphs[0];q.alignment=PP_ALIGN.CENTER
    r=q.add_run();r.text=label;r.font.size=Pt(size);r.font.bold=True;r.font.color.rgb=RGBColor.from_string(color);return b
def link(b,s):b.click_action.target_slide=s
def fox(p,full):
    s1=slide(p,TEAL,'Can you deliver the last letter?',CREAM,[('A game pitch by (your first name)',26,False,CREAM)],'Ask: Would you take this job?\n\nWait for two answers before you move on.',(.55,1.5,5.1,2.7),(.55,4.35,5.1,.95),'Title Slide',46)
    pic=s1.shapes.add_picture(os.path.join(ROOT,'assets/Fox_Illustration.jpg'),Inches(5.833),0,Inches(7.5),Inches(7.5));pic._element.nvPicPr.cNvPr.set('descr',ALT);pic.name='Fox picture'
    s2=slide(p,CREAM,'The goal',RUST,[('Cross the forest and deliver the letter before midnight.',48,True,TEAL)],'Ask: What could go wrong in a forest at night?')
    s3=slide(p,CREAM,'The challenge',RUST,[('Owls hunt by sight. Fog rolls in after dark.',48,True,TEAL),('How could you use that?',28,False,TEAL)],'This slide is the clue. Players who pick the risky choice come back here.')
    if not full:return
    s4=slide(p,TEAL,'An owl guards the bridge',CREAM,[('What do you do?',32,False,CREAM)],'Run across goes back to the clue on slide 3. Wait for fog goes to slide 5.',(.9,.9,11.5,1.2),(.9,2.3,11.5,1))
    s5=slide(p,CREAM,'You slipped past the owl',RUST,[('The fog hid you.',30,False,TEAL),('Design level two. What blocks the player?',46,True,TEAL)],'Give everyone one minute to sketch an idea.',bbox=(.95,1.75,11.4,3.6))
    b=[button(s1,'Start',.57,5.7,2.2,.85,GOLD,TEAL),button(s2,'Next',.97,5.95,2.2,.85,TEAL,CREAM),button(s3,'Go to the bridge',.97,5.95,3.6,.85,TEAL,CREAM),button(s4,'Wait for fog',.9,4.5,5,1.3,GOLD,TEAL,32),button(s4,'Run across',6.6,4.5,5,1.3,GOLD,TEAL,32),button(s5,'Read the clue again',.97,5.95,4.0,.85,TEAL,CREAM),button(s5,'Play again',5.25,5.95,2.5,.85,GOLD,TEAL)]
    for x,y in zip(b,[s2,s3,s4,s5,s3,s3,s1]):link(x,y)
def template(p):
    s1=slide(p,TEAL,'Type a question that makes people want to play',CREAM,[('A game pitch by (your first name)',26,False,CREAM)],'TIP: Try “Can you...?” or “What would you do if...?”\n\nPut one picture on the right half. Give it alt text.',(.55,1.3,6,2.9),(.55,4.35,6,.9),'Title Slide',42)
    s2=slide(p,CREAM,'The goal',RUST,[('The player must _____ before _____.',48,True,TEAL)],'TIP: A time limit or a danger makes the goal more exciting.')
    s3=slide(p,CREAM,'The challenge',RUST,[('Type the danger and one clue that helps.',44,True,TEAL),('How could you use that?',28,False,TEAL)],'TIP: Players who pick the risky choice come back here. The clue should help them without giving away the answer.')
    s4=slide(p,TEAL,'Type the moment when the player must choose',CREAM,[('What do you do?',32,False,CREAM)],'TIP: Make both choices sound smart.\n\nTo change a button, click the words inside it and type. Good choice opens slide 5. Risky choice returns to slide 3.\n\nSwap the two buttons so the good choice is not always on the left.',(.9,.7,11.5,1.6),(.9,2.5,11.5,1))
    s5=slide(p,CREAM,'You made it',RUST,[('_____ worked because _____.',30,False,TEAL),('Design level two. What blocks the player?',46,True,TEAL)],'TIP: End with a question that gets your audience thinking.',bbox=(.95,1.75,11.4,3.6))
    b=[button(s1,'Start',.57,5.7,2.2,.85,GOLD,TEAL),button(s2,'Next',.97,5.95,2.2,.85,TEAL,CREAM),button(s3,'Make a choice',.97,5.95,3.3,.85,TEAL,CREAM),button(s4,'Good choice',.9,4.5,5,1.3,GOLD,TEAL,32),button(s4,'Risky choice',6.6,4.5,5,1.3,GOLD,TEAL,32),button(s5,'Read the clue again',.97,5.95,4.0,.85,TEAL,CREAM),button(s5,'Play again',5.25,5.95,2.5,.85,GOLD,TEAL)]
    for x,y in zip(b,[s2,s3,s4,s5,s3,s3,s1]):link(x,y)
for name,title,fn in [('Game_Finished','Can you deliver the last letter?',lambda p:fox(p,True)),('Game_First_Three_Slides','Game pitch',lambda p:fox(p,False)),('Game_Pitch_Template','Game pitch template',template)]:
    p=base(title);fn(p);p.save(os.path.join(ROOT,'downloads',name+'.pptx'));print(name)
