export const PROJECTS = [
  {
    slug: "iot-rfid-attendance-system-esp8266",
    title: "IoT RFID Attendance System (ESP8266)",
    level: "Intermediate",
    delivered: true,
    summary: "A complete attendance system on a single ESP8266: scan a card, see it on a live dashboard. No external server needed.",
    description:
      "Students tap an RFID card and the ESP8266 records the entry and updates a real-time dashboard over WebSockets. The firmware, dashboard and analytics pages all run on the one module, so there is no cloud hosting bill. Built and delivered for KIHBT in Nairobi across three firmware versions.",
    features: ["Real-time dashboard over WebSockets", "Animated LCD boot sequence", "Attendance analytics charts", "Runs on one ESP8266, no server"],
    components: ["ESP8266 NodeMCU", "MFRC522 RFID Module + Cards", "16x2 LCD with I2C Backpack"],
  },
  {
    slug: "automatic-water-level-controller-pump-protection",
    title: "Automatic Water Level Controller & Pump Protection",
    level: "Intermediate",
    delivered: true,
    summary: "Senses tank levels, switches the pump on and off, and protects it from dry running and overflow.",
    description:
      "Multi-level tank sensing using BC547 transistor switches feeds an ESP8266 that decides when to run the pump. It prevents overflow and stops the pump if the source runs dry, which is what usually kills pumps. Delivered with a full schematic, GPIO map and bill of materials.",
    features: ["Multi-level tank sensing", "Dry-run and overflow protection", "Relay-driven pump control", "Full schematic and BOM"],
    components: ["ESP8266 NodeMCU", "BC547 NPN Transistor (pack of 10)", "5V Relay Module (1 channel)"],
  },
  {
    slug: "solar-charge-controller-battery-monitor",
    title: "Solar Charge Controller & Battery Monitor",
    level: "Advanced",
    delivered: true,
    summary: "A charge controller project with voltage and current monitoring for small solar and backup systems.",
    description:
      "Controls charging from a solar panel into a battery and reports voltage and charge state. A good project for students in power and renewable energy options because it combines power electronics with a microcontroller.",
    features: ["PWM charge control", "Battery voltage monitoring", "Low-voltage cut-off", "Display of charge state"],
    components: ["Arduino Nano (CH340)", "IRLZ44N Logic-Level MOSFET", "16x2 LCD with I2C Backpack"],
  },
  {
    slug: "pwm-dc-motor-speed-controller",
    title: "PWM DC Motor Speed Controller",
    level: "Beginner",
    delivered: true,
    summary: "Control the speed and direction of a DC motor with a potentiometer and a MOSFET or driver module.",
    description:
      "A first motor-control project. A potentiometer sets the PWM duty cycle and a MOSFET or L298N driver switches the motor. You learn PWM, flyback protection and how to size a driver for a load.",
    features: ["Speed control with PWM", "Direction control (L298N version)", "Flyback protection", "Works with Arduino Uno"],
    components: ["Arduino Uno R3 (ATmega328P)", "L298N Dual Motor Driver", "IRLZ44N Logic-Level MOSFET"],
  },
  {
    slug: "motion-activated-led-lighting-automation",
    title: "Motion-Activated LED Lighting Automation",
    level: "Beginner",
    delivered: true,
    summary: "Lights that turn on when someone walks in and off after a timer, using a PIR sensor and a relay or MOSFET.",
    description:
      "A PIR sensor detects movement and the controller turns on lighting for a set time. A light sensor can be added so it only switches on in the dark. Simple, useful and easy to demonstrate.",
    features: ["PIR motion detection", "Adjustable timer", "Optional darkness sensing with an LDR", "Relay or MOSFET output"],
    components: ["Arduino Nano (CH340)", "5V Relay Module (1 channel)", "IRLZ44N Logic-Level MOSFET"],
  },
  {
    slug: "esp32-weather-station-web-dashboard",
    title: "ESP32 Weather Station with Web Dashboard",
    level: "Intermediate",
    delivered: false,
    summary: "Measure temperature and humidity and view live readings on a web page served by the ESP32 itself.",
    description:
      "The ESP32 reads a DHT22 sensor and serves a responsive dashboard over WiFi. Add an OLED screen for local display and MQTT publishing for cloud logging. A solid IoT project idea for diploma and degree students.",
    features: ["Live dashboard served by the ESP32", "OLED local display", "Optional MQTT to the cloud", "Deep sleep for battery use"],
    components: ["ESP32 DevKit V1 (WiFi + Bluetooth)", "DHT22 Temperature & Humidity Sensor", "16x2 LCD with I2C Backpack"],
  },
  {
    slug: "smart-home-relay-control-esp32",
    title: "Smart Home Relay Control with ESP32",
    level: "Intermediate",
    delivered: false,
    summary: "Switch appliances from your phone through a web page or MQTT, with manual override switches.",
    description:
      "An ESP32 controls relays for lights and appliances from a phone browser on your local network. Add MQTT to integrate with Home Assistant. Use properly rated relays and enclosures when switching mains.",
    features: ["Phone control over WiFi", "Manual override switches", "State kept after power loss", "Optional MQTT"],
    components: ["ESP32 DevKit V1 (WiFi + Bluetooth)", "5V Relay Module (1 channel)"],
  },
  {
    slug: "arduino-automatic-plant-irrigation",
    title: "Automatic Plant Irrigation System",
    level: "Beginner",
    delivered: false,
    summary: "A soil moisture sensor decides when to run a small pump, so plants are watered only when needed.",
    description:
      "An Arduino reads a soil moisture sensor and runs a pump through a relay or MOSFET when the soil is dry. Easy to extend with a water-level sensor for the tank and an LCD for readings.",
    features: ["Soil moisture sensing", "Pump control", "Tank empty protection", "Status display"],
    components: ["Arduino Uno R3 (ATmega328P)", "5V Relay Module (1 channel)", "HC-SR04 Ultrasonic Distance Sensor"],
  },
  {
    slug: "esp32-energy-meter-power-monitor",
    title: "ESP32 Energy Meter and Power Monitor",
    level: "Advanced",
    delivered: false,
    summary: "Measure voltage, current, power and energy use, and log it to a dashboard.",
    description:
      "A power monitoring project using an ESP32 and a dedicated energy-metering module. It gives students experience with measurement, calibration and safe handling of mains voltage. Needs proper isolation and supervision.",
    features: ["Voltage, current and power readings", "Energy (kWh) accumulation", "Dashboard and logging", "Calibration routine"],
    components: ["ESP32 DevKit V1 (WiFi + Bluetooth)", "16x2 LCD with I2C Backpack"],
  },
];

export const projectBySlug = (slug) => PROJECTS.find((p) => p.slug === slug);
