# ფეხბურთის მსოფლიო ჩემპიონატების ისტორია • 1930–2026

გახსენით index.html ბრაუზერში. დეტალური რუკისთვის გამოიყენეთ ინტერნეტი და VS Code Live Server ან GitHub Pages. GitHub Pages-ისთვის ატვირთეთ cup საქაღალდის შიგთავსი რეპოზიტორიის მთავარ დონეზე.

## იდეა
როგორ შეიცვალა ტურნირი 13 გუნდიდან 48 გუნდამდე? 23 ამბავი გვიჩვენებს, როგორ გადავიდა ჩემპიონატი სამხრეთ ამერიკიდან ევროპაში, შემდეგ აზიასა და აფრიკაშიც. შეადარეთ 1954 და 2022 წლების გოლები და გუნდების რაოდენობა. მეტი გოლი მთელ ტურნირზე ყოველთვის არ ნიშნავს მეტ გოლს თითო მატჩში.

## ტექნოლოგიები და მონაცემები
HTML5, CSS3, Vanilla JS. D3.js 7 ქმნის დიაგრამას და წრფივ დროით მასშტაბს. Leaflet 1.9.4 იყენებს [OpenStreetMap](https://www.openstreetmap.org/copyright) რუკას. კავშირის შეფერხებისას ადგილობრივი GeoJSON ფენა აჩვენებს საზღვრებს. ისტორიული სტადიონების ადგილზე დღეს შეიძლება სხვა ნაგებობები იყოს. სლაიდშოუ იყენებს Web Animations API-ს. კლასიკური სკრიპტები ფაილის პირდაპირ გახსნის საშუალებას იძლევა.

js/data.js შეიცავს cups მასივს. year უნიკალური წელია, host მასპინძელია, city და venue მიუთითებს გადამწყვეტი მატჩის ადგილს, pos არის განედი და გრძედი. score ასახავს ანგარიშს პენალტების სერიამდე, story აღწერს მოვლენას, caption და photo არის ფოტოს აღწერა და წყარო. goals, teams და attendance მთელი ტურნირის მაჩვენებლებია. სხვადასხვა წყაროს დასწრების შეფასებები განსხვავდება. 1950 წელს ცალკე ფინალი არ ჩატარებულა.

## კავშირები
events.js-ში selectCup ცვლის current ინდექსს და აგზავნის cupchange მოვლენას. observe გადასცემს ჩანაწერს თითოეულ კომპონენტს. main.js ირჩევს პირველ წელს და აჩვენებს ყველა სტადიონს.
- timeline.js — წელი ცვლის რუკის ცენტრს, სლაიდს და აქტიურ სვეტს. 1938–1950 ინტერვალი სამჯერ გრძელია ჩვეულებრივზე.
- gallery.js — ისრები ცვლის წელს და ყველა ხედს. ბოლო სლაიდიდან პირველი იხსნება.
- map.js — მარკერი ირჩევს ტურნირს. Azteca და Maracanã ორ წელს აერთიანებს. სხვა წლის ასარჩევად გამოიყენეთ ამომხტარი ფანჯარა.
- chart.js — სვეტი ააქტიურებს შესაბამის წელს. მენიუ ცვლის საზომს და ინარჩუნებს არჩეულ წელს. სიმაღლე ნულიდან არჩეული მაჩვენებლის მაქსიმუმამდე გამოითვლება.

## წყაროები
- [ტურნირები და გუნდები](https://github.com/jfjelstul/worldcup)
- [დასწრება](https://github.com/datasets/football-datasets/blob/main/datasets/worldcup/attendance-by-edition.csv)
- [გოლები](https://www.thissportlife.com/sports/football-soccer/world-cup-men/goals/tournament-total.htm)
- [რუქის ფენა](https://github.com/holtzy/The-Python-Graph-Gallery/blob/master/static/data/world.geojson)
- [Leaflet](https://leafletjs.com/) და [D3](https://d3js.org/)
- AI-ის გამოყენება აღწერილია PROMPT.md-ში.

## ფოტოები და მატჩები
Wikimedia Commons-ის ბმულებზე მოცემულია ავტორები და ლიცენზიები. ფოტოები შემცირებულია. სტადიონის ზოგიერთი ფოტო სხვა დროსაა გადაღებული.

- [1930](https://en.wikipedia.org/wiki/1930_FIFA_World_Cup) — [ფოტო](https://commons.wikimedia.org/wiki/File:Uruguay_national_football_team_1930.jpg)
- [1934](https://en.wikipedia.org/wiki/1934_FIFA_World_Cup) — [ფოტო](https://commons.wikimedia.org/wiki/File:Italy_celebrating_1934.jpg)
- [1938](https://en.wikipedia.org/wiki/1938_FIFA_World_Cup) — [ფოტო](https://commons.wikimedia.org/wiki/File:Italy_v_Hungary_WC_1938_%282%29.jpg)
- [1950](https://en.wikipedia.org/wiki/1950_FIFA_World_Cup) — [ფოტო](https://commons.wikimedia.org/wiki/File:Urug1950.jpg)
- [1954](https://en.wikipedia.org/wiki/1954_FIFA_World_Cup) — [ფოტო](https://commons.wikimedia.org/wiki/File:L%27%C3%A9quipe_d%27Allemagne_championne_du_monde_de_football_en_1954.jpg)
- [1958](https://en.wikipedia.org/wiki/1958_FIFA_World_Cup) — [ფოტო](https://commons.wikimedia.org/wiki/File:Gilmar_and_Hamrin_1958_WC_final.jpg)
- [1962](https://en.wikipedia.org/wiki/1962_FIFA_World_Cup) — [ფოტო](https://commons.wikimedia.org/wiki/File:Estadio_Nacional_Julio_Mart%C3%ADnez_Pr%C3%A1danos_1962.jpg)
- [1966](https://en.wikipedia.org/wiki/1966_FIFA_World_Cup) — [ფოტო](https://commons.wikimedia.org/wiki/File:Wembley_Stadium_Twin_Towers.jpg)
- [1970](https://en.wikipedia.org/wiki/1970_FIFA_World_Cup) — [ფოტო](https://commons.wikimedia.org/wiki/File:Brazil_v_italy_1970_06.jpg)
- [1974](https://en.wikipedia.org/wiki/1974_FIFA_World_Cup) — [ფოტო](https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-N0716-0314%2C_Fu%C3%9Fball-WM%2C_BRD_-_Niederlande_2-1.jpg)
- [1978](https://en.wikipedia.org/wiki/1978_FIFA_World_Cup) — [ფოტო](https://commons.wikimedia.org/wiki/File:Kempes_versus_Holanda3.JPG)
- [1982](https://en.wikipedia.org/wiki/1982_FIFA_World_Cup) — [ფოტო](https://commons.wikimedia.org/wiki/File:The_Santiago_Bernabeu_Stadium_-_U-g-g-B-o-y.jpg)
- [1986](https://en.wikipedia.org/wiki/1986_FIFA_World_Cup) — [ფოტო](https://commons.wikimedia.org/wiki/File:Maradona_and_Rummenigge.jpg)
- [1990](https://en.wikipedia.org/wiki/1990_FIFA_World_Cup) — [ფოტო](https://commons.wikimedia.org/wiki/File:Stadio_Olimpico_2008.JPG)
- [1994](https://en.wikipedia.org/wiki/1994_FIFA_World_Cup) — [ფოტო](https://commons.wikimedia.org/wiki/File:2018.06.17_Over_the_Rose_Bowl%2C_Pasadena%2C_CA_USA_0040_%2842855674681%29.jpg)
- [1998](https://en.wikipedia.org/wiki/1998_FIFA_World_Cup) — [ფოტო](https://commons.wikimedia.org/wiki/File:Euro_2016_stade_de_France_France-Roumanie_%2827307532960%29.jpg)
- [2002](https://en.wikipedia.org/wiki/2002_FIFA_World_Cup) — [ფოტო](https://commons.wikimedia.org/wiki/File:NISSANSTADIUM20080608.JPG)
- [2006](https://en.wikipedia.org/wiki/2006_FIFA_World_Cup) — [ფოტო](https://commons.wikimedia.org/wiki/File:Football-stadium-berlin.jpg)
- [2010](https://en.wikipedia.org/wiki/2010_FIFA_World_Cup) — [ფოტო](https://commons.wikimedia.org/wiki/File:FIFA_World_Cup_2010_Uruguay_Ghana.jpg)
- [2014](https://en.wikipedia.org/wiki/2014_FIFA_World_Cup) — [ფოტო](https://commons.wikimedia.org/wiki/File:Germany_and_Argentina_face_off_in_the_final_of_the_World_Cup_2014_-2014-07-13_%286%29.jpg)
- [2018](https://en.wikipedia.org/wiki/2018_FIFA_World_Cup) — [ფოტო](https://commons.wikimedia.org/wiki/File:2018_World_Cup_Final_-_France_v_Croatia_-_1st_Half.jpg)
- [2022](https://en.wikipedia.org/wiki/2022_FIFA_World_Cup) — [ფოტო](https://commons.wikimedia.org/wiki/File:Argentina_3-3_Francia_-_Copa_Mundial_2022_-_Montiel_patea_el_penal_de_la_victoria.jpg)
- [2026](https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/overall-tournament-review-spain-argentina) — [ფოტო](https://commons.wikimedia.org/wiki/File:Spain_World_Cup_Winners_Argentina_v_Spain_19_July_2026-1.jpg)
