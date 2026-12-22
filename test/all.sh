# every room from its door, three groups at once: bash test/all.sh
cd "$(dirname "$0")/.." && node build/web.mjs || exit 1
node test/look.mjs hall:-1,0,44,0,.1 mono:0,0,2 red:1,0,1.5 orange:2,0,2 & node test/look.mjs yellow:3,0,2 green:4,0,2 cyan:5,0,2 blue:6,0,2 & node test/look.mjs pink:7,0,2 white:8,0,2 black:9,0,2 hall2:-1,0,20,0,.25 & wait
python test/sheet.py a hall mono red orange yellow green; python test/sheet.py b cyan blue pink white black hall2
