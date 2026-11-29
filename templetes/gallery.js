const components = [
    {
        name: "ESP32-C3 SuperMini",
        file: "../module/esp32 c3 supermini.glb",
        pin: [
            {
                slot: "hotspot-1",
                pos:"0m 0.005m 0.01m",
                norm:"0m 1m 0m",
                title: "USB Type-C",
                desc: "Power input (5V) and chip programming."
            },
            {
                slot :"hotspot-2",
                pos:"0m 0.006m -0.005m",
                norm: "0m 1m 0m",
                title: "ESP32-C3 Chip",
                desc: "Integrated RISC-V processor with WI-FI and Blutooth 5.",
            },
        ]

    },

    {
        name: "Arduino UNO",
        file: "../module/Arduino-UNO.glb",
        pin:[
            {
                slot: "hotspot-1",
                pos: "0.02m 0.01m 0m",
                norm: "0m 1m 0m",
                title: "ATmega328P",
                desc: "The board's main microcontroller.",
            },
        ]
    },
    {
        name: "HC-05 Bluetooth Module",
        file: "../module/HC-05.glb",
        pin:[]
    },
    {
        name:"HC-SR04 Ultrasonic Sensor",
        file:"../module/hc-sr04-ultrasonic-v11.glb",
        pin:[]
    },
    {
        name:"HC-SR501 PIR Sensor",
        file: "../module/HC.SR501.Case.glb",
        pin: []
    },
    {
        name: "LCD 1602 Display",
        file: "../module/1602LCD_frame.glb",
        pin:[]
    },
    {
        name: "0.96 inch OLED Display",
        file: "../module/LED Display Frame_0.96inch_RY.glb",
        pin:[]
    },
    {
        name: "RFID RC522 Module",
        file: "../module/RFID_RC522_top.glb",
        pin:[]
    },
    {
        name: "SG90 Micro Servo",
        file: "../module/SG90-Servo (1).glb",
        pin:[]
    },
    
];

let currentIndex = 0;

const viewer = document.getElementById("viewer");
const titleEl = document.getElementById("component-name");
const counterEl = document.getElementById("counter");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const infoPanel = document.getElementById("info-panel");
const pinTitle = document.getElementById("pin-title");
const pinDesc = document.getElementById("pin-desc");
const closePanel = document.getElementById("close-panel");

function loadComponant(index){
    const item = componants[index];
    titleEl.textContent = item.name;
    counterEl.textContent = `${index + 1} / ${components.length}`;
    viewer.setAttribute ("src", item.file);
    infoPanel.classList.add("hidden");

    viewer.querySelectorAll(".pin").forEach((el) => el.remove());

    item.pin.forEach((pin, idx) => {
        const btn = document.createElement("button");
        btn.className = "pin";
        btn.slot = pin.slot;
        btn.dataset.position = pin.pos;
        btn.dataset.normal = pin.norm;
        btn.textContent = idx + 1;

        btn.addEventListener("click", () => {
            pinTitle.textContent = pin.title;
            pinDesc.textContent = pin.desc;
            infoPanel.classList.remove("hidden");
        });

        viewer.appendChild(btn);
    });
}

prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + components.length) % components.length;
    loadComponant = (currentIndex);
});

nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % components.length;
    loadComponant = (currentIndex);
});

closePanel.addEventListener("click", () => {
    infoPanel.classList.add("hidden");
});

loadComponant(currentIndex);