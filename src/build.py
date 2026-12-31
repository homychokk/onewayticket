from pathlib import Path
import json,base64
base=Path(__file__).parent
js=(base/'terminal.js.txt').read_text(encoding="utf-8")
js=js.replace('__LISTENING__',(base/'listening.js.txt').read_text(encoding='utf-8-sig'))
js=js.replace('__FIGURES__',(base/'figures.js.txt').read_text(encoding='utf-8-sig'))
js=js.replace('__SETTINGS__',(base/'settings.js.txt').read_text(encoding='utf-8-sig'))
js=js.replace('__TAB_ICON__',base64.b64encode((base.parent/'extension/icon.png').read_bytes()).decode('ascii'))
js=js.replace('__LYRICS__',(base/'lyrics.js.txt').read_text(encoding='utf-8-sig'))
js=js.replace('__TIMED__',(base/'timed.js.txt').read_text(encoding='utf-8-sig'))
js=js.replace('__COVER__',(base/'cover.js.txt').read_text(encoding='utf-8-sig'))
js=js.replace('__WEAVE__',(base/'weave.js.txt').read_text(encoding='utf-8-sig'))
js=js.replace('__DOCK__',(base/'dock.js.txt').read_text(encoding='utf-8-sig'))
css=(base/'terminal.css').read_text(encoding="utf-8")
css+='\n'+(base/'home48.css').read_text(encoding='utf-8-sig')
assert js.count("__STYLE__")==1
output=js.replace("'<style>__STYLE__", "'<style>'+"+json.dumps(css,ensure_ascii=False)+"+'")
(base.parent/'extension/sfera.js').write_text(output,encoding='utf-8')

# Keep native styles and the desktop dock in separate sources.
(base.parent/'extension/theme.css').write_text((base/'site.css').read_text(encoding='utf-8')+'\n'+(base/'dock48.css').read_text(encoding='utf-8-sig'),encoding='utf-8')
