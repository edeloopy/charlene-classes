import pathlib,re
r=pathlib.Path(__file__).parent
t=(r/"src/template.html").read_text(encoding="utf-8")
def build(out,meta,data,title,color,color2,tagbg,selbg):
    d=((r/"src"/meta).read_text(encoding="utf-8") if meta else "")+"".join((r/"src"/f).read_text(encoding="utf-8") for f in ([data] if isinstance(data,str) else data))
    h=t.replace("__DATA__",d).replace("__TITLE__",title).replace("__COLOR2__",color2).replace("__COLOR__",color).replace("__TAGBG__",tagbg).replace("__SELBG__",selbg)
    (r/out).write_text(h,encoding="utf-8"); print(out,len(h)//1024,"KB")
build("physiology.html","physiology-meta.js","physiology-data.js","Human Physiology","#0f766e","#14b8a6","#ccfbf1","#f0fdfa")
build("materia-medica.html",None,"materia-data.js","Materia Medica","#15803d","#22c55e","#dcfce7","#f0fdf4")
build("immunology.html",None,"immunology-data.js","Basic Immunology","#be123c","#fb7185","#ffe4e6","#fff1f2")
build("acupuncture.html",None,["acu-%d.js"%i for i in range(5)],"Acupuncture: Channels & Points","#b45309","#f59e0b","#fef3c7","#fffbeb")
