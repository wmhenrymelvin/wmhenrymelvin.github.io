// =========================================================
// HENRY MELVIN PORTFOLIO — SCRIPT
//
// 🔧 TO ADD A NEW PROJECT: add an object to the PROJECTS
// array below. A card and its modal are generated
// automatically — no HTML editing required.
//
// 🔧 TO ADD A NEW CERTIFICATION: add an object to the
// CERTIFICATIONS array below ({ name, url, logo } — url is
// optional, omit or set to null if there isn't one; logo is
// also optional — path to an issuer badge image (e.g.
// "images/coursera-logo.png") shown next to the name,
// LinkedIn-style. Omit logo entirely if you don't have one.
// =========================================================

const ENGINEERING_PROJECTS = [
  {
    title: "Electronic Throttle Control System",
    thumbnail: "images/etc-thumbnail-wind-testing.png",
    description:
      "A servo-driven throttle control system built to control a wind " +
      "engine for military-related testing.",
    // 🔧 Step-by-step build story — shown in the project modal as a
    // scrollable, one-step-at-a-time viewer. Add/remove/reorder steps
    // freely; each needs a title, an image (or omit "image" for a
    // text-only step), and a description.
    steps: [
      {
        title: "Gauge Control Box",
        image: "images/etc-project-3.jpg",
        description:
          "Built with one other student — we split every stage of this " +
          "project together rather than dividing it by specialty, so " +
          "\"we\" below means both of us on the circuit design, the " +
          "fabrication, and the testing, not a stand-in for solo work. " +
          "We began by building a control box that consolidates " +
          "monitoring for the wind engine, wiring together analog gauges " +
          "for water temperature, oil pressure, and tachometer readings " +
          "into a single instrument panel. This gave us a reliable, " +
          "at-a-glance view of engine condition throughout testing — a " +
          "necessary foundation before layering any automated throttle " +
          "control on top of it.",
      },
      {
        title: "Circuit & Software Design",
        image: "images/etc-project-1.jpg",
        description:
          "With monitoring in place, we designed the control circuit and " +
          "logic behind the throttle itself. An Arduino reads wind speed " +
          "data from an SD card and converts it into a servo motion " +
          "profile, while also powering the control box's start/pause/" +
          "stop buttons and its onboard display — so a single board " +
          "handles the input data, the control logic, and the user " +
          "interface rather than treating them as separate systems. The " +
          "display shows the throttle's live position and progress in " +
          "real time during a test run.",
      },
      {
        title: "Engine Mount",
        image: "images/etc-project-2.jpg",
        description:
          "Next, we machined a mount to attach the throttle control " +
          "hardware directly to the engine, using CNC machines, mills, " +
          "band saws, and lathes. The initial mount design didn't hold up " +
          "as expected under real operating conditions, so we reworked " +
          "the approach — covered in the next few steps.",
      },
      {
        title: "Updated Control Box",
        image: "images/etc-control-box-v2.jpg",
        description:
          "We revised the control box to give us finer control during " +
          "testing: a dedicated screen, an SD card reader, and separate " +
          "start, pause, and stop buttons replaced the original " +
          "single-button setup. That let us pause a run mid-test without " +
          "resetting it entirely — a meaningful difference once you're " +
          "gathering repeatable data instead of just confirming the " +
          "system runs.",
      },
      {
        title: "Control Box Wiring",
        image: "images/etc-control-box-wiring.jpg",
        description:
          "Behind the panel: the relays, fuse block, and Arduino that " +
          "power the gauges and handle the new start/pause/stop controls. " +
          "Keeping this wiring organized and clearly labeled mattered as " +
          "much as the circuit design itself, since this box needed to be " +
          "serviceable and easy to troubleshoot in the field, not just on " +
          "a bench.",
      },
      {
        title: "Servo & Gearbox Upgrade",
        images: [
          "images/etc-servo-gearbox.jpg",
          "images/etc-gearbox-mount-closeup.jpg",
        ],
        description:
          "We also revised the servo layout, adding a gearbox to increase " +
          "output torque, and redesigning the coupler/head mount so it " +
          "could reliably hold the wire that pulls the throttle. On the " +
          "left, the servo and gearbox assembly on its own; on the right, " +
          "the same assembly mounted to the engine frame on rubber " +
          "isolators, which absorb vibration so the linkage doesn't " +
          "fatigue or slip during operation.",
      },
      {
        title: "Limit Switches in Action",
        video: "images/etc-limit-switch-v2.mp4",
        description:
          "Finally, we added limit switches to physically stop the " +
          "throttle plate at each end of its travel, preventing the servo " +
          "from over-driving the linkage and damaging the throttle body. " +
          "Since the switches themselves are small and largely enclosed " +
          "within the assembly, video captures their behavior far more " +
          "clearly than a still photo — watch the throttle plate reach " +
          "full travel and trigger the switch in real time.",
      },
      {
        title: "Real-World Application: Wind Testing",
        image: "images/etc-thumbnail-wind-testing.png",
        description:
          "This system's real testing ground looks like this — airboat " +
          "engines mounted in front of a wall of material, generating " +
          "sustained, controlled airflow to validate a design's wind " +
          "resistance rating. Holding an engine at a specific RPM for the " +
          "length of a test run used to mean someone manually working the " +
          "throttle by hand for hours at a time, with all the " +
          "inconsistency that introduces. With this system, the same SD " +
          "card that stores wind-speed data also stores an RPM profile " +
          "for a given test, and the Arduino reads that profile directly " +
          "off the card and translates it into servo movement — holding " +
          "the exact RPM called for, for exactly as long as the test " +
          "requires, without anyone touching the throttle. That's a big " +
          "part of the point of the whole project: replacing hours of " +
          "manual throttle work with a system that holds a precise, " +
          "repeatable RPM automatically, so results are consistent from " +
          "run to run instead of depending on how steady someone's hand " +
          "was that day.",
      },
    ],
  },
  {
    title: "SWIFTS",
    thumbnail: "images/swift-multi-cpu-docking.jpg",
    description: "Severe Weather In-field Treatment System",
    steps: [
      {
        title: "What It Is",
        images: ["images/swift-ccp-product.png", "images/swift-cpu-product.png"],
        // 🔧 UPDATE: swap in your own SWIFT photos here whenever you have them
        description:
          "SWIFTS stands for Severe Weather In-field Treatment System, built around " +
          "two connected components, both made of air beams — inflatable " +
          "structural tubes that pack down small in storage but hold real " +
          "structural load once inflated. On the left, the CCP (Casualty " +
          "Collection Point): a self-erecting shelter that sets up in " +
          "under 45 seconds with only 1-2 operators, docks up to four " +
          "CPUs at once, and is rated -40°F to +120°F with a 100 mph " +
          "wind-resistance rating. On the right, the CPU (Casualty " +
          "Protection Unit): an individual inflatable stretcher that " +
          "deploys in under 45 seconds — even with a patient already on " +
          "the ground — weighs about 15.5 lbs, and supports over 400 lbs " +
          "of load, with a hammock that holds the torso at roughly a 30° " +
          "angle to reduce aspiration risk. A CPU deploys directly beneath " +
          "an injured person at the point of injury, then transports and " +
          "docks into a CCP, keeping protection intact through the whole " +
          "transfer — and since one CCP docks up to four CPUs, this scales " +
          "from a single casualty to organized multi-patient triage.",
      },
      {
        title: "Air Beams",
        image: "images/swift-airbeam-components.jpg",
        description:
          "I helped fabricate several of the air beams — the inflatable " +
          "tubes that give both the CCP and CPU their structural rigidity " +
          "once inflated — and documented the fabrication process step by " +
          "step with written instructions and photos, so it could be " +
          "handed off and repeated consistently by whoever built the next " +
          "set.",
      },
      {
        title: "Circumferential Straps",
        images: [
          "images/swift-circumferential-strap-unfolded.jpg",
          "images/swift-circumferential-strap-buckle.jpg",
        ],
        description:
          "The circumferentials are the straps that wrap around the CCP " +
          "and CPU, cinching the air beams into their rated shape and " +
          "holding the whole assembly together. I helped design them for " +
          "repeatable manufacturing, rebuilt them in Onshape, and produced " +
          "engineering drawings in isometric, wrapped, and flat views. " +
          "From there I sewed the individual pieces into finished straps " +
          "myself — shown here mid-construction and as a finished piece " +
          "with its buckle hardware fitted — and fitted them onto the CCP " +
          "and CPU. Over the course of the project we built 5 complete " +
          "sets and standardized the process to make it faster and more " +
          "consistent going forward.",
      },
      {
        title: "The Finished CCP & CPU",
        images: [
          "images/swift-ccp-cpu-assembled.jpg",
          "images/swift-ccp-multi-module.jpg",
        ],
        description:
          "The result: a CPU stretcher and CCP shelter, inflated and " +
          "assembled in the shop — one of the 5 complete sets I helped " +
          "build and standardize. On the right, the CCP's multi-module " +
          "docking configuration, the same setup that lets a single " +
          "shelter take in up to four CPUs at once.",
      },
    ],
  },
  {
    title: "ISAS",
    thumbnail: "images/isas-hanging-forklift-cage.jpg",
    // 🔧 UPDATE: fill in what ISAS stands for once you have it
    description:
      "Scale-model testing in support of a stability project for a " +
      "military amphibious vehicle.",
    steps: [
      {
        title: "What It Is",
        image: "images/isas-model-shop.jpg",
        description:
          "ISAS is a vehicle stability project for the military, and our " +
          "team supported it by building and testing a 1/8-scale metal " +
          "model of the vehicle. I worked on the testing side: measuring " +
          "how the model behaves so the results could be checked against " +
          "reference figures before the model went into the wave pool.",
      },
      {
        title: "Building the Model",
        image: "images/isas-model-full-view.jpg",
        description:
          "Building an accurate scale model meant matching the weight " +
          "distribution as well as the shape. We added weights inside the " +
          "hull and on the lid to represent both crew-loaded weight and " +
          "gross vehicle weight, because where the weight sits changes " +
          "how the vehicle behaves. Without that, the model's results " +
          "wouldn't carry over to the full-size vehicle.",
      },
      {
        title: "Finding the Center of Gravity",
        image: "images/isas-hanging-forklift-cage.jpg",
        description:
          "To find the model's center of gravity, we suspended it from " +
          "the ceiling using a 22-foot rope and a custom mount, then " +
          "checked it carefully to confirm there was no tilt once it " +
          "settled. A model hanging perfectly level, with no lean in any " +
          "direction, confirms the suspension point lines up with the " +
          "center of gravity. That is the reference point needed before " +
          "any of the rotational testing that followed.",
      },
      {
        title: "My Role: Testing",
        image: "images/isas-leveling-check.jpg",
        description:
          "My job on this project was testing. Once the model hung level, " +
          "we built a torsion pendulum around it to measure its moment of " +
          "inertia and radius of gyration, which describe how the model " +
          "resists and responds to rotation. We repeated the measurements " +
          "at crew-loaded and gross vehicle weight, then checked the " +
          "results against reference figures to validate the model. " +
          "Afterward we used it for wave pool testing.",
      },
    ],
  },
  {
    title: "AI Bike Fit Analyzer",
    thumbnail: "images/bike-fit-diagram.svg?v=4",
    description:
      "An AI tool that grades a road bike fit from a single phone video.",
    steps: [
      {
        title: "What It Does",
        video: "images/bike-fit-overlay-v2.mp4",
        description:
          "A \"bike fit\" is the process of adjusting a bike — seat " +
          "height, handlebar position, and more — to match the rider's " +
          "body, so they're comfortable and efficient without straining a " +
          "joint. It's normally checked in person with specialized " +
          "equipment. This project checks it instead from a single phone " +
          "video: the clip above is it running live on my own pedal " +
          "stroke, with a color-coded skeleton locking onto my knee, hip, " +
          "shoulder, and elbow in real time as I ride.",
      },
      {
        title: "The Models Behind It",
        image: "images/yolo11-model-variants.png",
        description:
          "Built on Ultralytics' open-source YOLO11 " +
          "(github.com/ultralytics/ultralytics), using two of its model " +
          "types together: a pose model, which tracks specific joints on " +
          "your body like a skeleton, and a segmentation model, which " +
          "traces the full outline of your body pixel by pixel. Using " +
          "both keeps the tracking locked on even through the motion " +
          "blur of a full pedal stroke. Once the joints are found, the " +
          "tool measures the angles they form and compares them to real " +
          "bike-fit industry ranges — the same targets a professional " +
          "fitter checks by hand — grading each one green, amber, or red.",
      },
      {
        title: "The Key Frame",
        image: "images/bike-fit-bdc-still.jpg",
        description:
          "Every joint angle is graded at one specific moment in the " +
          "pedal stroke called bottom-dead-center — the point where your " +
          "knee is at its most extended, shown here. That's the same " +
          "moment a professional fitter would check by eye. Instead of " +
          "relying on one lucky screenshot, the tool automatically finds " +
          "this exact moment in every single pedal stroke across the " +
          "whole video — 45 of them in this run — and grades off the " +
          "typical value across all of them, so one awkward stroke can't " +
          "throw off the result.",
      },
      {
        title: "How It Works",
        description:
          "In plain terms: the tool watches the video and figures out " +
          "where your joints are in every frame, using the YOLO11 models " +
          "described above. From there, it's just geometry — measuring " +
          "the angle between three points (like hip-knee-ankle) frame by " +
          "frame using Python. The tricky part was picking the right " +
          "moment to measure, since any single frame can be a little " +
          "off. So instead of trusting one frame, it tracks your knee " +
          "angle across the whole ride, automatically finds every pedal " +
          "stroke on its own, and uses the typical angle across all of " +
          "them — so one awkward stroke doesn't throw off the grade.",
      },
      {
        title: "Results",
        description:
          "Ran it on my own fit: knee flexion, torso angle, and shoulder " +
          "angle all graded green — saddle height and reach were already " +
          "close to right. Elbow angle graded red at about 4°, " +
          "essentially locked out against a 15-30° target, flagging a " +
          "reach/cockpit adjustment I wouldn't have caught by feel. Hip " +
          "angle came back amber, just outside the target range.",
        table: {
          headers: ["Angle", "Measured", "Target", "Grade"],
          rows: [
            ["Knee flexion (BDC)", "39°", "30-40°", "good"],
            ["Torso from horizontal", "47°", "40-50°", "good"],
            ["Elbow flexion", "4°", "15-30°", "fail"],
            ["Shoulder angle", "86°", "80-95°", "good"],
            ["Hip angle (top)", "113°", "85-110°", "watch"],
          ],
        },
      },
    ],
  },
  {
    title: "Micro-Hydropower Site Analysis",
    thumbnail: "images/hydro-3d-model.jpg",
    description:
      "A capstone team study of a micro-hydropower plant at a wastewater " +
      "outfall on the North River, for the 2027 Hydropower Collegiate " +
      "Competition.",
    steps: [
      {
        title: "The Question",
        embed: "projects/hydro-3d-model.html",
        link: { href: "projects/hydro-3d-model.html", label: "Open the 3D model full screen" },
        description:
          "Fall 2026 to present, with a student team entering the U.S. " +
          "Department of Energy's 2027 Hydropower Collegiate Competition. " +
          "The site is the HRRSA North River Wastewater Treatment Facility " +
          "in Mt. Crawford, VA, where about 21 cfs of treated effluent " +
          "drops down a wooded bluff to the North River. The question was " +
          "whether that drop could produce 100 kW. The 3D site model above " +
          "drapes Google Earth imagery over the terrain so each concept can " +
          "be compared in place: drag to orbit, scroll to zoom, and switch " +
          "concepts in its panel.",
      },
      {
        title: "Measuring the Head",
        image: "images/hydro-head-profile.png",
        description:
          "USGS 3DEP 1 m LiDAR puts the gross drop from the top of the " +
          "existing cascade aerator to the river at about 40 ft, with a " +
          "likely range of 35 to 47 ft. At 21 cfs and 70 to 80% " +
          "water-to-wire efficiency, 100 kW would need 70 to 80 ft of net " +
          "head, so the site has roughly half of what the target requires.",
      },
      {
        title: "Penstock Concept",
        image: "images/hydro-site-plan.png",
        description:
          "A buried 30 in HDPE penstock beside the existing cascade loses " +
          "only about 1.3 ft of head on the way down, leaving about 38.7 ft " +
          "at the turbines. That works out to about 52 kW (42 to 65 kW " +
          "across the head range), or roughly 430 MWh per year. The cascade " +
          "stays in place as an automatic bypass and keeps aerating the " +
          "effluent.",
      },
      {
        title: "Recommendation",
        description:
          "100 kW is not reachable by gravity at this flow. Pumping effluent " +
          "uphill for extra head would cost about 86 kW to gain about 48 kW, " +
          "a net loss. The recommendation is to re-rate the project to about " +
          "50 kW, using five 10 kW reaction turbines fed by the 30 in " +
          "penstock, and to confirm the water surface elevation against " +
          "HRRSA's record drawings.",
        table: {
          headers: ["Concept", "Expected output", "Trade-off"],
          rows: [
            ["Penstock, 5 × 10 kW turbines", "≈ 52 kW", "Most power; needs surge protection"],
            ["Original target", "100 kW", "Needs 70 to 80 ft of head; site has ≈ 40 ft"],
          ],
        },
      },
    ],
  },
  {
    title: "Six-Servo Robot Arm",
    thumbnail: "images/robot-arm-3d.jpg",
    description:
      "A 3D-printable desktop arm designed in SOLIDWORKS around hobby " +
      "servos, with a model you can move in the browser.",
    steps: [
      {
        title: "Move the Arm",
        embed: "projects/robot-arm-3d.html",
        link: { href: "projects/robot-arm-3d.html", label: "Open the 3D model full screen" },
        description:
          "Drag a link or use the sliders to move each joint. Collisions " +
          "are on, so the arm stops when it touches the table or itself. " +
          "The shapes and joint limits come from the SOLIDWORKS assembly. " +
          "The layout is based on the open-source SO-101 arm by " +
          "TheRobotStudio.",
      },
      {
        title: "Fitting the Servos",
        image: "images/robot-arm-exploded.jpg",
        description:
          "The parts were redrawn to fit four MG996R servos in the base, " +
          "shoulder, elbow, and wrist, and two SG90s for the wrist roll and " +
          "gripper. Keeping the small servos at the far end cuts the weight " +
          "the shoulder has to lift. Every printed part fits a 220 mm bed.",
      },
      {
        title: "Testing the Design",
        description:
          "These are results from the CAD model and calculations. The arm " +
          "has not been printed yet. The first tests showed it could only " +
          "pick things up in a 30 mm band, so the elbow and wrist servo " +
          "horns were turned 40°, which widened that to 80 mm.",
        table: {
          headers: ["Check", "Result", "Target", "Status"],
          rows: [
            ["Shoulder stall margin, empty", "2.07x", "2x", "good"],
            ["Shoulder stall margin, 50 g load", "1.49x", "Above 1x", "watch"],
            ["Highest stress in a printed part", "5.5 MPa", "Under 15 MPa", "good"],
            ["Stable without bolting down", "0.77", "Above 1", "fail"],
          ],
        },
      },
    ],
  },
  // 🔧 UPDATE: add your next project here, e.g.
  // {
  //   title: "Project Name",
  //   description: "One or two sentence overview shown on the card.",
  //   steps: [
  //     { title: "Step name", image: "images/photo.jpg", description: "What happened in this step." },
  //     { title: "Step name", video: "images/clip.mp4", description: "Use video instead of image if you have a clip for this step." },
  //   ],
  // },
];

// 🔧 Data Analytics projects — same format as ENGINEERING_PROJECTS above.
// Add your first entry here whenever you're ready; the section already
// renders and links up automatically, no HTML editing needed.
const DATA_PROJECTS = [
  {
    title: "NYC Airbnb Market Analysis",
    description:
      "Cleaned messy real-world rental listing data and analyzed it to " +
      "find pricing trends across New York City.",
    steps: [
      {
        title: "The Business Question",
        description:
          "The goal of this analysis was to understand the structure of " +
          "the NYC Airbnb rental market: what listings typically cost, " +
          "how much that cost varies, and which types of rentals — " +
          "entire homes, private rooms, hotel rooms, or shared rooms — " +
          "make up the market. Questions like this matter to hosts " +
          "deciding how to price a new listing and to analysts tracking " +
          "how a market is shifting over time.",
      },
      {
        title: "Cleaning the Data",
        description:
          "The raw dataset came from Inside Airbnb's public NYC listings " +
          "export. Before any analysis could happen, the data needed real " +
          "cleanup: the price column arrived as text with dollar signs " +
          "and commas (e.g. \"$1,200\"), so I stripped that formatting and " +
          "converted it to a numeric type. Room type labels had " +
          "inconsistent casing, so I standardized them, and I removed " +
          "listings with missing price data rather than let them " +
          "distort the summary statistics. In a dataset this size, data " +
          "cleaning was the majority of the actual work — the analysis " +
          "itself only works if the underlying data is trustworthy.",
        code:
`import pandas as pd

listings = pd.read_csv('listings.csv')

# Convert price from text ("$1,200") to a numeric type
listings['price'] = (
    listings['price']
    .astype(str)
    .str.replace('$', '', regex=False)
    .str.replace(',', '', regex=False)
    .astype(float)
)

# Standardize room type labels
listings['room_type'] = listings['room_type'].str.lower()

# Drop rows with missing price data
listings = listings.dropna(subset=['price'])

listings.to_csv('nyc_airbnb_cleaned.csv', index=False)`,
      },
      {
        title: "Listings by Room Type",
        image: "images/airbnb-room-type-chart.png",
        description:
          "Across 21,515 listings, entire homes/apartments make up 53.6% " +
          "of the market and private rooms make up 43.3%, with hotel " +
          "rooms and shared rooms together accounting for just 3.1%. That " +
          "tells a clear story: NYC's Airbnb market is overwhelmingly " +
          "built around renting whole spaces or private rooms within a " +
          "home, not shared or hotel-style accommodations.",
        code:
`listings['room_type'].value_counts()

import matplotlib.pyplot as plt

listings['room_type'].value_counts().plot(kind='bar')
plt.title('NYC Airbnb Listings by Room Type')
plt.show()`,
      },
      {
        title: "Pricing Patterns",
        image: "images/airbnb-price-distribution.png",
        description:
          "The average nightly price came out to $278.23, but that number " +
          "is pulled upward by a small number of extreme luxury " +
          "listings — prices in the dataset range from $4.58 to as high " +
          "as $30,972.96 a night. The median price, $174.69, is a more " +
          "realistic picture of what a typical listing actually costs, " +
          "since it isn't distorted by those outliers. Recognizing when " +
          "the mean is misleading and the median tells the real story is " +
          "a basic but important judgment call in any pricing analysis.",
        code:
`listings['price'].mean()
listings['price'].median()
listings['price'].min()
listings['price'].max()`,
      },
      {
        title: "Tools & Takeaways",
        description:
          "Built entirely in Python with Pandas for data cleaning and " +
          "aggregation, and Matplotlib for visualization, in Google " +
          "Colab. Beyond the specific findings, this project was a good " +
          "reminder that most of the value in a data analysis comes " +
          "before the charts get made — in deciding how to handle " +
          "messy formatting, missing values, and outliers so the " +
          "numbers you report are actually trustworthy.",
      },
    ],
  },
  {
    title: "Word Frequency Analysis — Classic Novels",
    description:
      "Pulled the full text of a novel straight from a website and " +
      "counted word frequency to find its most common meaningful words.",
    steps: [
      {
        title: "The Business Question",
        description:
          "The goal here was to see what word frequency can reveal about " +
          "a text's themes: what are the most frequently used meaningful " +
          "words in a classic novel, once common filler words like " +
          "\"the,\" \"and,\" and \"of\" are removed from consideration? For " +
          "this project I used Moby Dick, pulled directly from Project " +
          "Gutenberg's public domain library.",
      },
      {
        title: "Scraping the Text",
        description:
          "Rather than downloading a text file by hand, I pulled the " +
          "novel's full HTML page directly from Project Gutenberg using " +
          "requests, then used BeautifulSoup to strip out all the HTML " +
          "markup and extract just the readable text of the book. " +
          "Scraping a live web page instead of working from a pre-cleaned " +
          "file is closer to how this kind of data collection actually " +
          "works in practice, where the source isn't handed to you in a " +
          "convenient format.",
        code:
`import requests
from bs4 import BeautifulSoup

url = 'https://www.gutenberg.org/files/2701/2701-h/2701-h.htm'
response = requests.get(url)
html = response.text

soup = BeautifulSoup(html, 'html.parser')
text = soup.get_text()`,
      },
      {
        title: "Cleaning & Counting",
        description:
          "The raw scraped text still included capitalization, " +
          "punctuation, and extremely common words like \"the\" and " +
          "\"and\" that would dominate any word-frequency count without " +
          "actually saying anything about the book's content. I " +
          "lowercased everything, stripped out punctuation and symbols " +
          "with a regular expression, and removed standard English " +
          "\"stopwords\" using NLTK's built-in stopword list before " +
          "counting how often each remaining word appeared.",
        code:
`import re
import nltk
from nltk.corpus import stopwords
from collections import Counter

nltk.download('stopwords')

text = text.lower()
text = re.sub(r'[^a-z\\s]', '', text)
words = text.split()

stop_words = set(stopwords.words('english'))
filtered_words = [word for word in words if word not in stop_words]

word_counts = Counter(filtered_words)
most_common = word_counts.most_common(10)`,
      },
      {
        title: "Key Findings",
        image: "images/moby-dick-word-frequency-v2.png",
        description:
          "\"Whale\" was, unsurprisingly, the most frequent meaningful " +
          "word in Moby Dick, appearing 962 times — followed by \"one\" " +
          "(891), \"like\" (575), and \"upon\" (565). \"Ahab,\" the " +
          "captain's name, cracks the top 10 at 421 mentions, right " +
          "alongside \"ye,\" reflecting the novel's period-accurate " +
          "dialogue. Even a simple word count like this reflects real " +
          "structure in the text — a whaling obsession and a distinctive " +
          "narrative voice both show up clearly in the numbers alone.",
        code:
`import pandas as pd

results_df = pd.DataFrame(most_common, columns=['word', 'count'])
results_df.to_csv('moby_dick_word_frequency.csv', index=False)

import matplotlib.pyplot as plt

results_df.plot(kind='bar', x='word', y='count', legend=False)
plt.title('Top 10 Most Frequent Words in Moby Dick')
plt.ylabel('Count')
plt.show()`,
      },
      {
        title: "Tools & Takeaways",
        description:
          "Built in Python with requests and BeautifulSoup for web " +
          "scraping, NLTK for stopword filtering, Pandas for organizing " +
          "the results, and Matplotlib for the chart, all in Google " +
          "Colab. This project is a smaller-scale companion to the NYC " +
          "Airbnb analysis above — together they show the same core " +
          "skill set applied to two different kinds of raw data: a " +
          "structured CSV export versus unstructured text scraped " +
          "directly from a live web page.",
      },
    ],
  },
];

const CERTIFICATIONS = [
  { name: "Microsoft 365 Fundamentals", url: "https://www.coursera.org/account/accomplishments/specialization/certificate/Z6HR36GN5Q0J", logo: "images/microsoft-logo.png" },
  { name: "Accelerate Your Job Search with AI", url: "https://www.coursera.org/account/accomplishments/verify/J43QSC4F2TE9", logo: "images/google-logo.jpg" },
  { name: "Work Smarter with Microsoft Excel", url: "https://www.coursera.org/account/accomplishments/verify/496YHGNSSS4T", logo: "images/microsoft-logo.png" },
  { name: "Work Smarter with Microsoft PowerPoint", url: "https://www.coursera.org/account/accomplishments/verify/EVYEM2WPS5MF", logo: "images/microsoft-logo.png" },
  { name: "Work Smarter with Microsoft Word", url: "https://www.coursera.org/account/accomplishments/verify/BBJ6FHI0D4O1", logo: "images/microsoft-logo.png" },
  { name: "Google Project Management", url: "https://www.coursera.org/account/accomplishments/professional-cert/certificate/1TM7194JJ38K", logo: "images/google-logo.jpg" },
  { name: "Foundations: Data, Data, Everywhere", url: "https://www.coursera.org/account/accomplishments/verify/FJUBJE7NJ1FX", logo: "images/google-logo.jpg" },
  { name: "Onshape: Introduction to Sketching", url: "https://ti-user-certificates.s3.amazonaws.com/6e557ed6-d03d-4c48-9492-4d18d145d7a1/d7120f61-72c7-4c0f-9478-cac118956c7a-henry-melvin-d677522e-647f-4c1e-ba1c-b41c1d6c0a59-certificate.pdf", logo: "images/onshape-logo.png" },
  { name: "Onshape: Introduction to Part Studios", url: "https://ti-user-certificates.s3.amazonaws.com/6e557ed6-d03d-4c48-9492-4d18d145d7a1/d7120f61-72c7-4c0f-9478-cac118956c7a-henry-melvin-ac12808f-e899-4eaf-8483-b6a6b0a27ba4-certificate.pdf", logo: "images/onshape-logo.png" },
  { name: "Onshape: Introduction to Assemblies", url: "https://ti-user-certificates.s3.amazonaws.com/6e557ed6-d03d-4c48-9492-4d18d145d7a1/d7120f61-72c7-4c0f-9478-cac118956c7a-henry-melvin-9518e26c-d321-4dc8-8db9-151d38dc6939-certificate.pdf", logo: "images/onshape-logo.png" },
  { name: "Onshape: Introduction to 2D Drawings", url: "https://ti-user-certificates.s3.amazonaws.com/6e557ed6-d03d-4c48-9492-4d18d145d7a1/d7120f61-72c7-4c0f-9478-cac118956c7a-henry-melvin-0edfade4-605b-42ae-ae95-cc66399417c2-certificate.pdf", logo: "images/onshape-logo.png" },
  { name: "Onshape: Direct Editing", url: "https://ti-user-certificates.s3.amazonaws.com/6e557ed6-d03d-4c48-9492-4d18d145d7a1/d7120f61-72c7-4c0f-9478-cac118956c7a-henry-melvin-343dd4f6-e626-465e-8b62-fa46ca46cb36-certificate.pdf", logo: "images/onshape-logo.png" },
  { name: "Understanding Curves", url: "https://ti-user-certificates.s3.amazonaws.com/6e557ed6-d03d-4c48-9492-4d18d145d7a1/d7120f61-72c7-4c0f-9478-cac118956c7a-henry-melvin-43042ac5-33f4-4f4f-a3a9-99dc5bb21051-certificate.pdf", logo: "images/onshape-logo.png" },
  { name: "Mandatory Controlled Unclassified Information", url: "images/cui-certificate.jpg", logo: "images/dod-logo.jpg" },
];

// Known grade tokens a table cell can carry — rendered as a lamp dot
// instead of raw text. Anything else in a cell renders as plain text.
const GRADE_LAMPS = {
  good: { className: '', label: 'Good' },
  watch: { className: 'grade-cell--amber', label: 'Watch' },
  fail: { className: 'grade-cell--red', label: 'Fail' },
};

function renderTableCell(cell) {
  const grade = GRADE_LAMPS[cell];
  if (!grade) return cell;
  return `<span class="grade-cell ${grade.className}"><span class="lamp-dot" aria-hidden="true"></span>${grade.label}</span>`;
}

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Footer year ---- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Certification count next to the Certifications title ---- */
  const pad2 = n => String(n).padStart(2, '0');
  const certCountEl = document.getElementById('certCount');
  if (certCountEl) certCountEl.textContent = String(CERTIFICATIONS.length);

  /* ---- Render certifications ---- */
  const certGrid = document.getElementById('certGrid');
  CERTIFICATIONS.forEach(cert => {
    const el = document.createElement(cert.url ? 'a' : 'div');
    el.className = 'cert-card';
    if (cert.url) {
      el.href = cert.url;
      el.target = '_blank';
      el.rel = 'noopener';
    }
    if (cert.logo) {
      const logoImg = document.createElement('img');
      logoImg.src = cert.logo;
      logoImg.alt = '';
      logoImg.loading = 'lazy';
      logoImg.decoding = 'async';
      logoImg.className = 'cert-card-logo';
      el.appendChild(logoImg);
    }
    const nameSpan = document.createElement('span');
    nameSpan.textContent = cert.name;
    el.appendChild(nameSpan);
    certGrid.appendChild(el);
  });

  /* ---- Render project cards + wire up modal ---- */
  const modalOverlay = document.getElementById('modalOverlay');
  const modalClose = document.getElementById('modalClose');
  const modalStepTitle = document.getElementById('modalStepTitle');
  const modalStepImage = document.getElementById('modalStepImage');
  const modalStepVideo = document.getElementById('modalStepVideo');
  const modalStepImagesRow = document.getElementById('modalStepImagesRow');
  const modalStepDesc = document.getElementById('modalStepDesc');
  const modalStepTable = document.getElementById('modalStepTable');
  const modalStepCode = document.getElementById('modalStepCode');
  const modalStepCodeText = document.getElementById('modalStepCodeText');
  const modalStepDots = document.getElementById('modalStepDots');
  const modalStepPrev = document.getElementById('modalStepPrev');
  const modalStepNext = document.getElementById('modalStepNext');
  const modalStepViewer = document.getElementById('modalStepViewer');
  const modalProjectTitle = document.getElementById('modalProjectTitle');
  const modalStepCount = document.getElementById('modalStepCount');
  const modalStepLink = document.getElementById('modalStepLink');
  const modalStepEmbed = document.getElementById('modalStepEmbed');

  let activeSteps = [];
  let activeStepIndex = 0;

  function renderStep() {
    const step = activeSteps[activeStepIndex];
    if (!step) return;

    modalStepTitle.textContent = step.title || '';
    if (modalStepCount) {
      modalStepCount.textContent = activeSteps.length > 1
        ? `Step ${activeStepIndex + 1} of ${activeSteps.length}`
        : '';
    }

    // Always pause and clear the video first so a playing clip doesn't
    // keep making noise/progress after you've stepped away from it.
    modalStepVideo.pause();
    modalStepVideo.removeAttribute('src');
    modalStepVideo.load();
    modalStepVideo.style.display = 'none';
    modalStepImage.style.display = 'none';
    modalStepImagesRow.style.display = 'none';
    modalStepImagesRow.innerHTML = '';
    if (modalStepEmbed) {
      modalStepEmbed.style.display = 'none';
      if (modalStepEmbed.getAttribute('src') !== 'about:blank') modalStepEmbed.src = 'about:blank';
    }

    if (step.embed && modalStepEmbed) {
      // Live interactive page (e.g. a 3D model) shown inside the step
      modalStepEmbed.src = step.embed;
      modalStepEmbed.title = step.title || 'Embedded model';
      modalStepEmbed.style.display = 'block';
    } else if (step.images && step.images.length) {
      modalStepImagesRow.innerHTML = step.images
        .map(src => `<img src="${src}" alt="${step.title || ''}">`)
        .join('');
      modalStepImagesRow.style.display = 'flex';
    } else if (step.video) {
      modalStepVideo.src = step.video;
      modalStepVideo.style.display = 'block';
    } else if (step.image) {
      modalStepImage.src = step.image;
      modalStepImage.alt = step.title || '';
      modalStepImage.style.display = 'block';
    }

    modalStepDesc.textContent = step.description;

    // Optional link button, e.g. { href: "projects/model.html", label: "Open the 3D model" }
    if (modalStepLink) {
      if (step.link && step.link.href) {
        modalStepLink.href = step.link.href;
        modalStepLink.textContent = step.link.label || 'Open';
        modalStepLink.style.display = 'inline-flex';
      } else {
        modalStepLink.removeAttribute('href');
        modalStepLink.style.display = 'none';
      }
    }

    // Optional data table — e.g. { headers: [...], rows: [[...], ...] }.
    // A cell whose value is one of the known grade tokens renders as a
    // lamp dot + label instead of raw text (see GRADE_LAMPS below).
    if (step.table && step.table.rows && step.table.rows.length) {
      const theadHtml = step.table.headers
        ? `<thead><tr>${step.table.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>`
        : '';
      const tbodyHtml = `<tbody>${step.table.rows
        .map(row => `<tr>${row.map(cell => `<td>${renderTableCell(cell)}</td>`).join('')}</tr>`)
        .join('')}</tbody>`;
      modalStepTable.innerHTML = `<table>${theadHtml}${tbodyHtml}</table>`;
      modalStepTable.style.display = 'block';
    } else {
      modalStepTable.innerHTML = '';
      modalStepTable.style.display = 'none';
    }

    // Optional code snippet — plain string, rendered verbatim in a code block
    if (step.code) {
      modalStepCodeText.textContent = step.code;
      modalStepCode.style.display = 'block';
    } else {
      modalStepCodeText.textContent = '';
      modalStepCode.style.display = 'none';
    }

    modalStepDots.innerHTML = activeSteps
      .map((_, i) => `<button type="button" class="step-dot${i === activeStepIndex ? ' is-active' : ''}" data-index="${i}" aria-label="Go to step ${i + 1}"></button>`)
      .join('');

    modalStepPrev.disabled = activeStepIndex === 0;
    modalStepNext.disabled = activeStepIndex === activeSteps.length - 1;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function goToStep(index) {
    if (index < 0 || index >= activeSteps.length) return;
    if (prefersReducedMotion) {
      activeStepIndex = index;
      renderStep();
      return;
    }
    // Crossfade: fade the current step out, swap content while invisible,
    // then fade the new step in.
    modalStepViewer.classList.add('is-transitioning');
    window.setTimeout(() => {
      activeStepIndex = index;
      renderStep();
      modalStepViewer.classList.remove('is-transitioning');
    }, 160);
  }

  modalStepDots.addEventListener('click', (e) => {
    const dot = e.target.closest('.step-dot');
    if (dot) goToStep(Number(dot.dataset.index));
  });
  modalStepPrev.addEventListener('click', () => goToStep(activeStepIndex - 1));
  modalStepNext.addEventListener('click', () => goToStep(activeStepIndex + 1));

  function openModal(project) {
    if (modalProjectTitle) modalProjectTitle.textContent = project.title || '';
    if (project.steps && project.steps.length) {
      activeSteps = project.steps;
      activeStepIndex = 0;
      renderStep();
      modalStepViewer.style.display = 'block';
    } else {
      activeSteps = [];
      modalStepViewer.style.display = 'none';
    }

    modalOverlay.classList.add('is-open');
    // Focus the dialog itself so the close button doesn't show a focus ring on open
    modalOverlay.querySelector('.modal').focus({ preventScroll: true });
  }

  function closeModal() {
    modalOverlay.classList.remove('is-open');
    if (modalStepEmbed) { modalStepEmbed.src = 'about:blank'; modalStepEmbed.style.display = 'none'; }
    modalStepVideo.pause();
  }

  const ARROW_ICON = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3.5 10.5l7-7M5 3.5h5.5V9"/></svg>';

  // Shown on a card when a project has no photo at all (thumbnail or step image).
  const NO_PHOTO_ART = `
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M-20 190 C 60 190, 80 70, 170 80 S 260 210, 330 150 S 400 60, 440 70" fill="none" stroke="rgba(245,247,249,.14)" stroke-width="22" stroke-linecap="round"/>
      <path d="M-20 190 C 60 190, 80 70, 170 80 S 260 210, 330 150 S 400 60, 440 70" fill="none" stroke="#11161C" stroke-width="6" stroke-linecap="round"/>
      <path d="M-20 190 C 60 190, 80 70, 170 80 S 260 210, 330 150 S 400 60, 440 70" fill="none" stroke="rgba(245,247,249,.5)" stroke-width="1" stroke-dasharray="2 7"/>
      <circle cx="250" cy="168" r="9" fill="#1F55B8"/>
      <circle cx="250" cy="168" r="20" fill="none" stroke="rgba(31,85,184,.35)"/>
    </svg>
    <span class="lbl">No photo yet</span>`;

  // Card image: the project's thumbnail, else the first image any step has.
  function cardImage(project) {
    if (project.thumbnail) return { src: project.thumbnail, fromStep: false };
    for (const step of project.steps || []) {
      if (step.image) return { src: step.image, fromStep: true };
      if (step.images && step.images.length) return { src: step.images[0], fromStep: true };
    }
    return null;
  }

  function renderProjectGrid(gridEl, projects) {
    if (!gridEl) return;
    projects.forEach((project, i) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'p shell';
      const img = cardImage(project);
      const mediaHtml = img
        ? `<span class="img${img.fromStep ? ' img--chart' : ''}"><img src="${img.src}" alt="" loading="lazy" decoding="async"></span>`
        : `<span class="img img--none">${NO_PHOTO_ART}</span>`;
      card.innerHTML = `
        <span class="core">
          ${mediaHtml}
          <span class="txt">
            <span>
              <span class="n">${pad2(i + 1)}</span>
              <span class="t">${project.title}</span>
              <span class="d">${project.description}</span>
            </span>
            <span class="arrow">${ARROW_ICON}</span>
          </span>
        </span>
      `;
      card.setAttribute('aria-label', `${project.title}: open the full build record`);
      card.addEventListener('click', () => openModal(project));
      gridEl.appendChild(card);
    });

    const placeholder = document.createElement('div');
    placeholder.className = 'soon';
    placeholder.textContent = 'More projects coming soon';
    gridEl.appendChild(placeholder);
  }

  renderProjectGrid(document.getElementById('engineeringProjectGrid'), ENGINEERING_PROJECTS);
  renderProjectGrid(document.getElementById('dataProjectGrid'), DATA_PROJECTS);

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
    if (!modalOverlay.classList.contains('is-open')) return;
    if (e.key === 'ArrowRight') goToStep(activeStepIndex + 1);
    if (e.key === 'ArrowLeft') goToStep(activeStepIndex - 1);
  });

  /* ---- Nav: each switch lights up, plus an indicator bar that
     slides to sit under whichever one is active; explicit smooth
     scroll, scroll-spy ---- */
  const switchButtons = document.querySelectorAll('.switch');
  const sections = document.querySelectorAll('section.plate');
  const navEl = document.getElementById('nav');
  const navHeight = navEl.getBoundingClientRect().bottom;

  /* ---- Mobile menu sheet ---- */
  const burger = document.getElementById('burger');
  const sheet = document.getElementById('sheet');
  function toggleSheet(open) {
    sheet.classList.toggle('on', open);
    navEl.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    sheet.setAttribute('aria-hidden', String(!open));
  }
  if (burger && sheet) {
    burger.addEventListener('click', () => toggleSheet(!sheet.classList.contains('on')));
    sheet.addEventListener('click', (e) => { if (e.target.closest('a')) toggleSheet(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && sheet.classList.contains('on')) toggleSheet(false); });
  }
  const navIndicator = document.querySelector('.nav-indicator');

  let isClickScrolling = false;
  let clickScrollTimeout = null;
  let activeSectionId = null;
  let indicatorFrame = null;

  function moveIndicator(btn) {
    if (!btn || !navIndicator) return;
    // Read the layout values and write the transform inside the same
    // animation frame, batched via rAF, so a burst of setActive() calls
    // (e.g. the observer flickering between two sections right at the
    // bottom of the page) can't force a synchronous layout read on
    // every call while the user is mid-scroll.
    if (indicatorFrame) cancelAnimationFrame(indicatorFrame);
    indicatorFrame = requestAnimationFrame(() => {
      // translateY too, not just translateX: when the switch bank wraps
      // to a second row, the active switch isn't necessarily in the
      // same row the indicator's static CSS position would assume.
      // A short orange bar tucked inside the bottom of the active pill.
      const inset = 14;
      const y = btn.offsetTop + btn.offsetHeight - 6;
      const width = Math.max(btn.offsetWidth - inset * 2, 8);
      navIndicator.style.transform = `translate(${btn.offsetLeft + inset}px, ${y}px) scaleX(${width})`;
      indicatorFrame = null;
    });
  }

  function setActive(id) {
    if (id === activeSectionId) return;
    activeSectionId = id;
    switchButtons.forEach(b => {
      b.classList.toggle('is-active', b.dataset.section === id);
    });
    moveIndicator(document.querySelector('.switch.is-active'));
  }

  // Explicit smooth scroll on click, with the active switch lit
  // immediately (rather than waiting on scroll-spy), so the lamp
  // never sits in a half-updated state while the page is moving.
  switchButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = btn.dataset.section;
      const target = document.getElementById(targetId);
      if (!target) return;

      setActive(targetId);

      isClickScrolling = true;
      clearTimeout(clickScrollTimeout);

      const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight - 8;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });

      // Release the scroll-spy lock once the scroll animation
      // has had time to finish.
      clickScrollTimeout = setTimeout(() => { isClickScrolling = false; }, 900);
    });
  });

  // Scroll-spy: highlight whichever section is most visible,
  // but only when the user is scrolling manually (not mid-click-scroll).
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      if (isClickScrolling) return;
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

    sections.forEach(section => observer.observe(section));
  }

  // The last section is often shorter than the rootMargin band above, so
  // it can never cleanly satisfy it - right at the bottom of the page the
  // observer has nothing stable to land on and can flicker between the
  // last two sections on every tiny scroll adjustment. Once the page is
  // within a few pixels of its true bottom, just force the last section
  // active and skip the observer's math entirely.
  let bottomCheckFrame = null;
  window.addEventListener('scroll', () => {
    if (bottomCheckFrame) return;
    bottomCheckFrame = requestAnimationFrame(() => {
      bottomCheckFrame = null;
      if (isClickScrolling || !sections.length) return;
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      if (atBottom) setActive(sections[sections.length - 1].id);
    });
  }, { passive: true });

  // Keep the indicator aligned through font load, resize, and wrap changes.
  // `window.load` alone isn't enough: the nav labels use Martian Mono with
  // `font-display: swap`, so the browser paints a fallback font first and
  // swaps in the real one whenever its download finishes - which can land
  // well after `load` fires. Without re-measuring at that point, the
  // indicator keeps the fallback font's (wider) button width baked into its
  // transform, so it visibly overhangs into the next switch once the real,
  // narrower font swaps in. `document.fonts.ready` is the correct signal
  // for "every font actually used on this page has resolved."
  window.addEventListener('load', () => moveIndicator(document.querySelector('.switch.is-active')));
  window.addEventListener('resize', () => moveIndicator(document.querySelector('.switch.is-active')));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => moveIndicator(document.querySelector('.switch.is-active')));
  }
  moveIndicator(document.querySelector('.switch.is-active'));

  /* ---- Reveal on scroll (and once, on load, for the hero) ---- */
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealTargets = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealTargets.forEach(target => revealObserver.observe(target));
  } else {
    document.querySelectorAll('.reveal').forEach(target => target.classList.add('is-visible'));
  }

});
