const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        // If the element is on the screen...
        if (entry.isIntersecting) {
            entry.target.classList.add('visible'); // ...add the 'visible' class
        }
    });
}, { threshold: 0.1 }); // Trigger when 10% of the element is visible

// Tell the observer to watch every element that has the class "reveal"
const elements = document.querySelectorAll('.reveal');
elements.forEach(el => observer.observe(el));




let savedTheme = localStorage.getItem("theme");
if (savedTheme.includes("light-theme")) {
    document.body.classList.add("light-theme")

}
function themechange(){
    if(document.body.classList.contains("light-theme")){
        document.body.classList.remove("light-theme")
        localStorage.setItem("theme", "")
        
    }
    else {
        document.body.classList.add("light-theme")
        localStorage.setItem("theme", "light-theme");
        
    }
}







const bacteriaData = {
    Deinococcus: {
        name: "Deinococcus radiodurans",
        desc: "Deinococcus radiodurans is a bacterium, an extremophile and one of the most radiation-resistant organisms known.",
        img: "../pictures/new1.jpg"
    },
    Bdellovibrio: {
        name: "Bdellovibrio",
        desc: "Bdellovibrio is a genus of gram-negative, obligate aerobic bacteria. One of the most notable characteristics of this genus is that members can prey upon other gram-negative bacteria and feed on the biopolymers, e.g. proteins and nucleic acids, of their hosts. They have two lifestyles: a host-dependent, highly mobile phase, the 'attack phaseì, in which they form 'bdelloplasts' in their host bacteria; and a slow-growing, irregularly shaped, host-independent form.",
        img: "../pictures/new2.jpg"
    },
    Lactobacillus: {
        name: "Lactobacillus",
        desc: "Lactobacillus is a vital probiotic that protects the human body by converting sugars into lactic acid. This process creates an acidic shield that blocks harmful pathogens and supports a healthy immune system. Whether aiding digestion or fermenting foods like yogurt, these bacteria are essential partners in maintaining our daily health and biological balance.",
        img: "../pictures/new3.jpg"
    },
    Alcanivorax: {
        name: "Alcanivorax",
        desc: "While many bacteria thrive in the human body, Alcanivorax is a fascinating 'extremophile' found in the world’s deepest oceans. It remains nearly invisible until an oil spill occurs, at which point it springs into action. This unique microbe actually eats oil, breaking down toxic hydrocarbons and converting them into harmless fatty acids. By cleaning up environmental disasters that would otherwise take decades to resolve, these tiny 'oil-eaters' serve as the ocean's natural, high-speed cleaning crew.",
        img: "../pictures/new4.jpg" 
    }
};

function showBacteria(type) {
    const display = document.getElementById('bacteria-display');
    const data = bacteriaData[type];

    
display.innerHTML = "";

const img = document.createElement("img");
img.src = data.img;
img.alt = data.name;

const div = document.createElement("div");
div.className = "display-info";

const h3 = document.createElement("h3");
h3.textContent = data.name;

const p = document.createElement("p");
p.textContent = data.desc;

div.appendChild(h3);
div.appendChild(p);

display.appendChild(img);
display.appendChild(div);
    
    display.style.opacity = 0;
    setTimeout(() => {
        display.style.opacity = 1;
    }, 50);
}







function show(){
    let i = document.getElementById("myinput")
    if (i.type == "password") {
        i.type="text"
    }
    else {
        i.type="password"
    }
}

function poet(){
    const all = "0123456789qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM"
    let b= all.length
    let lenght = 8;
    let password = ""
    for (let c =0; c<lenght; c++){
    let i = Math.floor(Math.random() * b);
    let char = all[i]
    password = password + char;
    
    }
    document.getElementById("myinput").value=password

    return password;

}



const items = [
  {
    key: "ecoli",
    name: "Escherichia coli, Living",
    price: 14.80,
    type: "culture",
    img: "https://www.carolina.com/images/product/medium/155067.jpg"
  },
  {
    key: "bacillus",
    name: "Bacillus Cultures",
    price: 14.80,
    type: "culture",
    img: "https://www.carolina.com/images/product/medium/154865.jpg"
  },
  {
    key: "lactobacillus",
    name: "Lactobacillus Acidophilus, Living",
    price: 14.80,
    type: "culture",
    img: "https://www.carolina.com/images/product/medium/living.jpg"
  },
  {
    key: "staphylococcus",
    name: "Staphylococcus Cultures",
    price: 14.80,
    type: "culture",
    img: "https://www.carolina.com/images/product/medium/155518.jpg"
  },
  {
    key: "serratia",
    name: "Serratia Bacteria Cultures",
    price: 14.80,
    type: "culture",
    img: "https://www.carolina.com/images/product/medium/155448.jpg"
  },
  {
    key: "enterobacter",
    name: "Enterobacter Bacteria Cultures",
    price: 14.80,
    type: "culture",
    img: "https://www.carolina.com/images/product/medium/155030.jpg"
  },
  {
    key: "clostridium",
    name: "Clostridium Cultures",
    price: 14.80,
    type: "culture",
    img: "https://www.carolina.com/images/product/medium/155015.jpg"
  },
  {
    key: "rhizobium",
    name: "Rhizobium, Living",
    price: 14.80,
    type: "culture",
    img: "https://www.carolina.com/images/product/medium/living.jpg"
  },
  {
    key: "ecoli_plush",
    name: "GIANTmicrobes® E. coli Plush",
    price: 14.80,
    type: "toy",
    img: "https://www.carolina.com/images/product/medium/155730.jpg"
  },
  {
    key: "staph_plush",
    name: "GIANTmicrobes® Staphylococcus Plush",
    price: 14.80,
    type: "toy",
    img: "https://www.carolina.com/images/product/medium/155734.jpg"
  },
  {
    key: "pseudo_plush",
    name: "GIANTmicrobes® Pseudomonas Plush",
    price: 14.95,
    type: "toy",
    img: "https://www.carolina.com/images/product/medium/155732.jpg"
  },
  {
    key: "antibiotic_kit",
    name: "Antibiotic Sensitivity Kit",
    price: 63.00,
    type: "kit",
    img: "https://www.carolina.com/images/product/medium/154740P.jpg"
  },
  {
    key: "ferment_kit",
    name: "Bacterial Fermentation Kit",
    price: 137.30,
    type: "kit",
    img: "https://www.carolina.com/images/product/medium/154710P.jpg"
  },
  {
    key: "gram_model",
    name: "Gram Stain Comparison Set, Living",
    price: 77.05,
    type: "model",
    img: "https://www.carolina.com/images/product/medium/154615.jpg"
  }
];

let activeTypes = new Set();
let under20 = false;

function applyFilters() {
  activeTypes.clear();

  const checkboxes = document.querySelectorAll('.type-checkbox');
  for (let i = 0; i < checkboxes.length; i++) {
    if (checkboxes[i].checked) {
      activeTypes.add(checkboxes[i].value);
    }
  }

  under20 = document.getElementById('under20').checked;

  renderGrid();
}

function renderGrid() {
  const grid = document.getElementById('grid');
  grid.innerHTML = '';

  for (let i = 0; i < items.length; i++) {
    const item = items[i];

    const typeMatch = activeTypes.size === 0 || activeTypes.has(item.type);
    const priceMatch = !under20 || item.price < 20;

    if (!typeMatch || !priceMatch) {
      continue;
    }

    const card = document.createElement('div');
    card.className = 'card';

    const img = document.createElement('img');
    img.src = item.img;
    img.alt = item.name;

    const name = document.createElement('h3');
    name.textContent = item.name;

    const price = document.createElement('span');
    price.textContent = '$' + item.price.toFixed(2);

    card.appendChild(img);
    card.appendChild(name);
    card.appendChild(price);
    grid.appendChild(card);
  }
}

renderGrid();