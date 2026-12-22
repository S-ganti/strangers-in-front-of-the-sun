# from the middle of the rooms, and looking back at the door: bash test/inside.sh
cd "$(dirname "$0")/.." && node build/web.mjs || exit 1
node test/look.mjs m_red:1,0,25,0,.18 m_orange:2,1,40,0,.12 m_yellow:3,0,24,0,.3 m_green:4,0,28,0,.15 & node test/look.mjs m_blue:6,0,30,0,.35 m_pink:7,8,34,0,.12 m_white:8,0,45,0,.1 m_black:9,0,36,0,.12 & node test/look.mjs back_mono:0,0,26,3.14,.15 back_red:1,0,26,3.14,.15 back_cyan:5,0,45,3.14,.2 back_blue:6,0,30,3.14,.2 & wait
python test/sheet.py c m_red m_orange m_yellow m_green m_blue m_pink; python test/sheet.py d m_white m_black back_mono back_red back_cyan back_blue
