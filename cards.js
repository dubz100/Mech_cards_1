window.MECH_CARDS = [
  {
    "id": "core_force_balance",
    "topic": "Core balances",
    "subtopic": "Newtonian mechanics",
    "type": "recall",
    "level": 1,
    "title": "Force balance",
    "prompt": "What is the master force balance?",
    "equation": "ΣF = ma",
    "answer": "For quasi-static problems, set acceleration to zero: <b>ΣF = 0</b>.",
    "variables": {
      "ΣF": "net external force",
      "m": "mass",
      "a": "acceleration"
    },
    "when": "Start here for loads, supports, inertial loads, reactions and free-body diagrams.",
    "example": {
      "question": "A 0.25 kg part sees 30 g. Estimate inertial force.",
      "answer": "F = ma = 0.25 × 30 × 9.81 ≈ 74 N."
    },
    "derivation": "Newton’s second law. Static equilibrium is the special case where acceleration is zero.",
    "leads_to": [
      "core_moment_balance",
      "load_inertial_g"
    ],
    "tags": [
      "force",
      "balance",
      "FBD"
    ]
  },
  {
    "id": "core_static_equilibrium",
    "topic": "Core balances",
    "subtopic": "Equilibrium",
    "type": "recall",
    "level": 1,
    "title": "Static equilibrium",
    "prompt": "What equations define static equilibrium?",
    "equation": "ΣF<sub>x</sub>=0, ΣF<sub>y</sub>=0, ΣF<sub>z</sub>=0; ΣM=0",
    "answer": "Use force equilibrium plus moment equilibrium. Missing moments are a common interview trap.",
    "variables": {
      "F": "force",
      "M": "moment"
    },
    "when": "Use for mounted parts, brackets, beams, fasteners and any quasi-static FBD.",
    "example": {
      "question": "A bracket has a downward load at an offset. What must the mount react?",
      "answer": "A vertical force and a moment/reaction couple."
    },
    "derivation": "From Newton’s laws with zero linear and angular acceleration.",
    "leads_to": [
      "stress_bending",
      "joint_bolt_group_moment"
    ],
    "tags": [
      "equilibrium",
      "FBD"
    ]
  },
  {
    "id": "core_moment_balance",
    "topic": "Core balances",
    "subtopic": "Moments",
    "type": "recall",
    "level": 1,
    "title": "Moment balance",
    "prompt": "What is the rotational equivalent of force balance?",
    "equation": "ΣM = Iα",
    "answer": "For static problems: <b>ΣM = 0</b>.",
    "variables": {
      "ΣM": "net external moment",
      "I": "mass moment of inertia",
      "α": "angular acceleration"
    },
    "when": "Use when forces act away from supports, hinges, shafts or centres of rotation.",
    "example": {
      "question": "A force of 100 N acts 50 mm from a hinge.",
      "answer": "M = Fr = 100 × 0.05 = 5 N·m."
    },
    "derivation": "Rotational form of Newton’s second law.",
    "leads_to": [
      "moment_force",
      "rot_inertia_torque"
    ],
    "tags": [
      "moment",
      "torque"
    ]
  },
  {
    "id": "core_energy_balance",
    "topic": "Core balances",
    "subtopic": "Energy",
    "type": "recall",
    "level": 1,
    "title": "Energy balance",
    "prompt": "What is the generic mechanical energy balance?",
    "equation": "E<sub>initial</sub> + W<sub>in</sub> = E<sub>final</sub> + W<sub>loss</sub>",
    "answer": "Energy is useful when a distance, deformation, height, speed, heating or storage mechanism is known.",
    "variables": {
      "E": "energy",
      "W": "work"
    },
    "when": "Use for impacts, stopping distance, springs, batteries, heating, motors and losses.",
    "example": {
      "question": "Stopping distance is known but stopping time is not.",
      "answer": "Use energy: Fd = ΔE."
    },
    "derivation": "Conservation of energy with work input and losses included.",
    "leads_to": [
      "energy_work",
      "energy_kinetic",
      "impact_stopping_force"
    ],
    "tags": [
      "energy",
      "work"
    ]
  },
  {
    "id": "core_impulse_balance",
    "topic": "Core balances",
    "subtopic": "Momentum",
    "type": "recall",
    "level": 1,
    "title": "Impulse balance",
    "prompt": "What balance is best when force acts over a known time?",
    "equation": "J = ∫Fdt = Δp",
    "answer": "For constant average force: <b>FΔt = mΔv</b>.",
    "variables": {
      "J": "impulse",
      "p": "momentum",
      "Δt": "pulse duration"
    },
    "when": "Use for shock pulses, collisions, sudden acceleration/deceleration and recoil-like reasoning.",
    "example": {
      "question": "A 1 kg mass changes speed by 10 m/s in 5 ms.",
      "answer": "F_avg = mΔv/Δt = 1×10/0.005 = 2000 N."
    },
    "derivation": "Newton’s second law integrated over time.",
    "leads_to": [
      "impulse_momentum",
      "shock_pulse_triangle"
    ],
    "tags": [
      "impulse",
      "momentum",
      "shock"
    ]
  },
  {
    "id": "core_power_balance",
    "topic": "Core balances",
    "subtopic": "Power",
    "type": "recall",
    "level": 1,
    "title": "Power balance",
    "prompt": "What is power at the most general level?",
    "equation": "P = dE/dt",
    "answer": "Power is the rate of energy transfer. It links energy, time, force-speed and torque-speed.",
    "variables": {
      "P": "power",
      "E": "energy",
      "t": "time"
    },
    "when": "Use when rate, duty cycle, battery draw, motor sizing or heating matters.",
    "example": {
      "question": "A motor delivers 600 J in 10 s.",
      "answer": "P = E/t = 60 W."
    },
    "derivation": "Time derivative of energy.",
    "leads_to": [
      "power_linear",
      "power_rotary",
      "thermal_heat_from_power"
    ],
    "tags": [
      "power",
      "rate"
    ]
  },
  {
    "id": "core_mass_flow_balance",
    "topic": "Core balances",
    "subtopic": "Flow",
    "type": "recall",
    "level": 1,
    "title": "Mass/flow balance",
    "prompt": "What is the basic mass flow relation?",
    "equation": "ṁ = ρQ = ρAv",
    "answer": "Mass flow connects velocity, area and density.",
    "variables": {
      "ṁ": "mass flow rate",
      "ρ": "density",
      "Q": "volumetric flow",
      "A": "area",
      "v": "velocity"
    },
    "when": "Use for cooling flow, pumps, ducts, inlets, leaks and fluid residence time.",
    "example": {
      "question": "Air flows through a 0.01 m² duct at 5 m/s, density 1.2 kg/m³.",
      "answer": "ṁ = 1.2×0.01×5 = 0.06 kg/s."
    },
    "derivation": "Continuity applied to a flow stream.",
    "leads_to": [
      "flow_continuity",
      "fluid_power"
    ],
    "tags": [
      "flow",
      "continuity"
    ]
  },
  {
    "id": "core_heat_balance",
    "topic": "Core balances",
    "subtopic": "Thermal",
    "type": "recall",
    "level": 1,
    "title": "Heat balance",
    "prompt": "What is the lumped heat balance?",
    "equation": "mc<sub>p</sub>dT/dt = Q̇<sub>in</sub> − Q̇<sub>out</sub>",
    "answer": "Thermal mass stores heat; conduction/convection/radiation remove it.",
    "variables": {
      "m": "mass",
      "c_p": "specific heat",
      "T": "temperature",
      "Q̇": "heat flow rate"
    },
    "when": "Use for electronics, motors, batteries, housings and short-duration thermal loads.",
    "example": {
      "question": "20 W goes into 0.2 kg of aluminium for 60 s, no losses.",
      "answer": "ΔT = Pt/(mc_p) = 20×60/(0.2×900) ≈ 6.7 °C."
    },
    "derivation": "Energy balance applied to heat storage.",
    "leads_to": [
      "thermal_adiabatic_rise",
      "thermal_convection"
    ],
    "tags": [
      "thermal",
      "heat"
    ]
  },
  {
    "id": "load_inertial_g",
    "topic": "Forces & load paths",
    "subtopic": "FBD and reactions",
    "type": "recall",
    "level": 1,
    "title": "Inertial g-load",
    "prompt": "What force does a mass experience under n g acceleration?",
    "equation": "F = nmg",
    "answer": "Multiply mass by acceleration in m/s².",
    "variables": {},
    "when": "High-g load cases, shock tables, transport loads and mounted electronics.",
    "example": {
      "question": "0.4 kg at 25 g",
      "answer": "F = 0.4×25×9.81 ≈ 98 N"
    },
    "derivation": "Special case of F=ma where a=ng.",
    "leads_to": [
      "moment_force",
      "stress_bending"
    ],
    "tags": [
      "g-load",
      "inertia"
    ]
  },
  {
    "id": "moment_force",
    "topic": "Forces & load paths",
    "subtopic": "FBD and reactions",
    "type": "recall",
    "level": 1,
    "title": "Force to moment",
    "prompt": "How do you convert an offset force into a moment?",
    "equation": "M = Fr",
    "answer": "Use the perpendicular lever arm. Vector form: M = r × F.",
    "variables": {},
    "when": "Brackets, hinges, shafts, handles, control surfaces and fastener groups.",
    "example": {
      "question": "80 N at 75 mm",
      "answer": "M = 80×0.075 = 6 N·m"
    },
    "derivation": "Moment is rotational effect of a force about a point.",
    "leads_to": [
      "stress_bending",
      "actuator_hinge_moment"
    ],
    "tags": [
      "moment"
    ]
  },
  {
    "id": "load_centroid_udl",
    "topic": "Forces & load paths",
    "subtopic": "FBD and reactions",
    "type": "recall",
    "level": 1,
    "title": "Distributed load resultant",
    "prompt": "How do you replace a uniform distributed load?",
    "equation": "F = wL, acting at L/2",
    "answer": "A uniform load can be replaced by its resultant at the centroid.",
    "variables": {},
    "when": "Beams, panels, pressure loads and weight distributed over length.",
    "example": {
      "question": "w=30 N/m over 2 m",
      "answer": "F=60 N acting at the midpoint."
    },
    "derivation": "Integrate load distribution over length.",
    "leads_to": [
      "beam_shear_moment_relations"
    ],
    "tags": [
      "beam",
      "distributed-load"
    ]
  },
  {
    "id": "beam_shear_moment_relations",
    "topic": "Forces & load paths",
    "subtopic": "FBD and reactions",
    "type": "recall",
    "level": 2,
    "title": "Shear-moment relationships",
    "prompt": "How are distributed load, shear and bending moment related?",
    "equation": "dV/dx = −w(x); dM/dx = V(x)",
    "answer": "Load integrates to shear; shear integrates to moment.",
    "variables": {},
    "when": "Beam diagrams and identifying where peak bending occurs.",
    "example": {
      "question": "For no distributed load, what is shear?",
      "answer": "V is constant and M varies linearly."
    },
    "derivation": "Differential equilibrium of a beam element.",
    "leads_to": [
      "stress_bending"
    ],
    "tags": [
      "beam",
      "shear",
      "moment"
    ]
  },
  {
    "id": "load_parallel_stiffness",
    "topic": "Forces & load paths",
    "subtopic": "FBD and reactions",
    "type": "decision",
    "level": 2,
    "title": "Load sharing by stiffness",
    "prompt": "Two parallel load paths are not equally stiff. How does load split?",
    "equation": "Fᵢ = kᵢF_total/Σk",
    "answer": "The stiffer path attracts more load.",
    "variables": {},
    "when": "Multiple brackets, bolts, bonded paths, parallel springs and over-constrained assemblies.",
    "example": {
      "question": "One path is 3× stiffer than the other.",
      "answer": "It takes 3/4 of the load; the softer path takes 1/4."
    },
    "derivation": "Equal displacement in parallel load paths: F_i = k_i δ.",
    "leads_to": [
      "stiffness_axial"
    ],
    "tags": [
      "load-sharing",
      "stiffness"
    ]
  },
  {
    "id": "friction_basic",
    "topic": "Forces & load paths",
    "subtopic": "FBD and reactions",
    "type": "recall",
    "level": 1,
    "title": "Friction limit",
    "prompt": "What is the maximum friction force before sliding?",
    "equation": "F_f ≤ μN",
    "answer": "Friction force is limited by coefficient of friction times normal reaction.",
    "variables": {},
    "when": "Clamps, brakes, bolted joints, sliding guides and contact loads.",
    "example": {
      "question": "μ=0.3, clamp load 1000 N",
      "answer": "Slip force ≈ 300 N."
    },
    "derivation": "Coulomb friction model.",
    "leads_to": [
      "joint_slip_clamp"
    ],
    "tags": [
      "friction",
      "joint"
    ]
  },
  {
    "id": "normal_on_incline",
    "topic": "Forces & load paths",
    "subtopic": "FBD and reactions",
    "type": "recall",
    "level": 2,
    "title": "Inclined plane normal force",
    "prompt": "For a mass on an incline, what are the gravity components?",
    "equation": "Normal: mg cosθ; downslope: mg sinθ",
    "answer": "Resolve weight into components normal and parallel to the slope.",
    "variables": {},
    "when": "Ramps, wedges, sliding mechanisms and simple FBD tests.",
    "example": {
      "question": "10 kg on 30° slope",
      "answer": "Downslope ≈ 10×9.81×0.5 = 49 N."
    },
    "derivation": "Resolve mg relative to incline axes.",
    "leads_to": [],
    "tags": [
      "FBD",
      "incline"
    ]
  },
  {
    "id": "pressure_force",
    "topic": "Forces & load paths",
    "subtopic": "FBD and reactions",
    "type": "recall",
    "level": 1,
    "title": "Pressure to force",
    "prompt": "How do you convert pressure over area into force?",
    "equation": "F = pA",
    "answer": "Use gauge pressure if ambient pressure acts on the other side.",
    "variables": {},
    "when": "Pneumatics, hydraulics, pressure vessels, seals, diaphragms and panels.",
    "example": {
      "question": "2 bar gauge over 10 cm²",
      "answer": "F = 2e5×0.001 = 200 N."
    },
    "derivation": "Pressure is force per unit area.",
    "leads_to": [
      "fluid_power",
      "stress_hoop_thin_wall"
    ],
    "tags": [
      "pressure",
      "force"
    ]
  },
  {
    "id": "centre_of_pressure",
    "topic": "Forces & load paths",
    "subtopic": "FBD and reactions",
    "type": "decision",
    "level": 2,
    "title": "Resultant pressure location",
    "prompt": "Where does a uniform pressure load act?",
    "equation": "At the area centroid",
    "answer": "For uniform pressure, resultant force pA acts through centroid of area.",
    "variables": {},
    "when": "Panels, covers, doors, fins and pressure-loaded surfaces.",
    "example": {
      "question": "Uniform pressure on a rectangular hatch.",
      "answer": "Force acts at the rectangle centre."
    },
    "derivation": "Integrate pressure over area; uniform distribution gives centroid.",
    "leads_to": [
      "moment_force"
    ],
    "tags": [
      "pressure",
      "centroid"
    ]
  },
  {
    "id": "spring_parallel_series",
    "topic": "Forces & load paths",
    "subtopic": "FBD and reactions",
    "type": "recall",
    "level": 2,
    "title": "Equivalent spring stiffness",
    "prompt": "What are equivalent stiffnesses for springs in parallel and series?",
    "equation": "Parallel: k_eq=Σk; Series: 1/k_eq=Σ(1/k)",
    "answer": "Parallel paths add stiffness; series compliances add flexibility.",
    "variables": {},
    "when": "Mounts, compliant assemblies, isolators and load sharing.",
    "example": {
      "question": "Two 1000 N/m springs in parallel.",
      "answer": "k_eq = 2000 N/m."
    },
    "derivation": "Parallel springs share displacement; series springs share force.",
    "leads_to": [
      "vibration_natural_frequency"
    ],
    "tags": [
      "spring",
      "stiffness"
    ]
  },
  {
    "id": "stress_axial",
    "topic": "Structures & stiffness",
    "subtopic": "Stress, stiffness and stability",
    "type": "recall",
    "level": 1,
    "title": "Axial stress",
    "prompt": "What stress comes from direct tension or compression?",
    "equation": "σ = F/A",
    "answer": "Use net load-carrying area, not gross envelope area if holes/cutouts exist.",
    "variables": {},
    "when": "Rods, links, bolts, lugs, columns and simple members.",
    "example": {
      "question": "500 N through 25 mm²",
      "answer": "σ = 500/25e-6 = 20 MPa."
    },
    "derivation": "Stress is force per area.",
    "leads_to": [
      "strength_fos"
    ],
    "tags": [
      "stress",
      "axial"
    ]
  },
  {
    "id": "stress_shear",
    "topic": "Structures & stiffness",
    "subtopic": "Stress, stiffness and stability",
    "type": "recall",
    "level": 1,
    "title": "Direct shear stress",
    "prompt": "What is the average shear stress on a section?",
    "equation": "τ = V/A",
    "answer": "For double shear, effective area is doubled.",
    "variables": {},
    "when": "Pins, bolts, webs, adhesive shear and shear tabs.",
    "example": {
      "question": "1000 N on one 8 mm bolt in single shear",
      "answer": "A=πd²/4≈50 mm²; τ≈20 MPa."
    },
    "derivation": "Average shear over a load-carrying area.",
    "leads_to": [
      "joint_bolt_shear"
    ],
    "tags": [
      "stress",
      "shear"
    ]
  },
  {
    "id": "stress_bearing",
    "topic": "Structures & stiffness",
    "subtopic": "Stress, stiffness and stability",
    "type": "recall",
    "level": 1,
    "title": "Bearing stress",
    "prompt": "What bearing stress acts around a pin/bolt hole?",
    "equation": "σ_b = F/(td)",
    "answer": "Bearing stress checks local crushing around a hole.",
    "variables": {},
    "when": "Lugs, clevises, bolted plates, composite inserts and pin joints.",
    "example": {
      "question": "F=1000 N, t=2 mm, d=5 mm",
      "answer": "σ_b=1000/(0.002×0.005)=100 MPa."
    },
    "derivation": "Projected contact area of hole is t×d.",
    "leads_to": [
      "joint_bearing_tearout"
    ],
    "tags": [
      "bearing",
      "joint"
    ]
  },
  {
    "id": "stress_bending",
    "topic": "Structures & stiffness",
    "subtopic": "Stress, stiffness and stability",
    "type": "recall",
    "level": 1,
    "title": "Bending stress",
    "prompt": "What is the basic bending stress relation?",
    "equation": "σ = My/I; at outer fibre σ_max = Mc/I",
    "answer": "Bending stress scales with moment and distance from neutral axis.",
    "variables": {},
    "when": "Beams, brackets, arms, panels and load offsets.",
    "example": {
      "question": "A moment of 10 N·m acts on a section with c/I=5000 m⁻³.",
      "answer": "σ=10×5000=50 kPa? Check units: c/I is m⁻³, result Pa."
    },
    "derivation": "Euler-Bernoulli beam stress distribution.",
    "leads_to": [
      "beam_deflection_cantilever",
      "section_rect_I"
    ],
    "tags": [
      "bending",
      "stress"
    ]
  },
  {
    "id": "stress_torsion",
    "topic": "Structures & stiffness",
    "subtopic": "Stress, stiffness and stability",
    "type": "recall",
    "level": 2,
    "title": "Torsional shear stress",
    "prompt": "What shear stress comes from torque in a circular shaft?",
    "equation": "τ = Tr/J",
    "answer": "Outer radius gives maximum torsional stress.",
    "variables": {},
    "when": "Shafts, hinges, couplings, screws and drive elements.",
    "example": {
      "question": "Torque T with larger shaft radius and J",
      "answer": "Stress falls strongly as radius/J improves."
    },
    "derivation": "Elastic torsion theory for circular shafts.",
    "leads_to": [
      "torsion_twist"
    ],
    "tags": [
      "torsion",
      "shaft"
    ]
  },
  {
    "id": "stress_von_mises_simple",
    "topic": "Structures & stiffness",
    "subtopic": "Stress, stiffness and stability",
    "type": "recall",
    "level": 2,
    "title": "von Mises combined stress",
    "prompt": "For combined normal and shear stress, what simple von Mises check is useful?",
    "equation": "σ_vm = √(σ² + 3τ²)",
    "answer": "Compare σ_vm with yield stress for ductile metals.",
    "variables": {},
    "when": "Combined bending, axial, shear and torsion in ductile parts.",
    "example": {
      "question": "σ=80 MPa and τ=40 MPa",
      "answer": "σ_vm=√(80²+3×40²)=√11200≈106 MPa."
    },
    "derivation": "Distortion energy yield criterion simplified for one normal + one shear stress.",
    "leads_to": [
      "strength_fos"
    ],
    "tags": [
      "yield",
      "combined-stress"
    ]
  },
  {
    "id": "strength_fos",
    "topic": "Structures & stiffness",
    "subtopic": "Stress, stiffness and stability",
    "type": "recall",
    "level": 1,
    "title": "Factor of safety",
    "prompt": "How do you define factor of safety and margin?",
    "equation": "FoS = allowable/applied; MoS = allowable/applied − 1",
    "answer": "Clarify allowable: yield, ultimate, buckling, fatigue, slip or temperature.",
    "variables": {},
    "when": "Any design check where applied load/stress/temperature is compared to allowable.",
    "example": {
      "question": "Allowable 300 MPa, applied 150 MPa",
      "answer": "FoS=2, MoS=1."
    },
    "derivation": "Ratio of capacity to demand.",
    "leads_to": [],
    "tags": [
      "safety",
      "margin"
    ]
  },
  {
    "id": "hooke_law",
    "topic": "Structures & stiffness",
    "subtopic": "Stress, stiffness and stability",
    "type": "recall",
    "level": 1,
    "title": "Hooke’s law",
    "prompt": "What links stress and strain in linear elasticity?",
    "equation": "σ = Eε",
    "answer": "Elastic modulus E is stiffness of the material, not the whole structure.",
    "variables": {},
    "when": "Elastic deflection, strain estimation and material comparisons.",
    "example": {
      "question": "E=70 GPa, strain=0.001",
      "answer": "σ=70 MPa."
    },
    "derivation": "Linear elastic constitutive law.",
    "leads_to": [
      "stiffness_axial"
    ],
    "tags": [
      "elasticity",
      "material"
    ]
  },
  {
    "id": "stiffness_axial",
    "topic": "Structures & stiffness",
    "subtopic": "Stress, stiffness and stability",
    "type": "recall",
    "level": 1,
    "title": "Axial stiffness",
    "prompt": "What is axial stiffness of a straight member?",
    "equation": "k = EA/L",
    "answer": "Stiffer if E or A increases, softer if length increases.",
    "variables": {},
    "when": "Tie rods, columns, bolts, springs approximated as axial members.",
    "example": {
      "question": "Aluminium rod: E=70 GPa, A=10 mm², L=0.1 m",
      "answer": "k=70e9×10e-6/0.1=7e6 N/m."
    },
    "derivation": "Combine σ=F/A, ε=δ/L and σ=Eε.",
    "leads_to": [
      "load_parallel_stiffness"
    ],
    "tags": [
      "stiffness",
      "axial"
    ]
  },
  {
    "id": "beam_deflection_cantilever",
    "topic": "Structures & stiffness",
    "subtopic": "Stress, stiffness and stability",
    "type": "recall",
    "level": 1,
    "title": "Cantilever deflection",
    "prompt": "What is tip deflection of a cantilever with end load?",
    "equation": "δ = FL³/(3EI)",
    "answer": "Length dominates: deflection scales with L³.",
    "variables": {},
    "when": "Brackets, arms, sensor mounts and overhung masses.",
    "example": {
      "question": "If length doubles, what happens to deflection?",
      "answer": "It increases 8× if all else is constant."
    },
    "derivation": "Euler-Bernoulli beam solution for fixed-free beam.",
    "leads_to": [
      "vibration_natural_frequency"
    ],
    "tags": [
      "beam",
      "deflection"
    ]
  },
  {
    "id": "beam_deflection_simply_supported",
    "topic": "Structures & stiffness",
    "subtopic": "Stress, stiffness and stability",
    "type": "recall",
    "level": 2,
    "title": "Simply supported centre-load deflection",
    "prompt": "What is centre deflection for a simply-supported beam with central point load?",
    "equation": "δ = FL³/(48EI)",
    "answer": "Boundary conditions massively change deflection coefficient.",
    "variables": {},
    "when": "Frames, rails, bridges, supports and quick stiffness estimates.",
    "example": {
      "question": "Same beam as cantilever but simply supported.",
      "answer": "Deflection coefficient is much smaller than cantilever tip load case."
    },
    "derivation": "Euler-Bernoulli beam solution.",
    "leads_to": [],
    "tags": [
      "beam",
      "deflection"
    ]
  },
  {
    "id": "torsion_twist",
    "topic": "Structures & stiffness",
    "subtopic": "Stress, stiffness and stability",
    "type": "recall",
    "level": 2,
    "title": "Angle of twist",
    "prompt": "What is the twist angle of a circular shaft under torque?",
    "equation": "θ = TL/(GJ)",
    "answer": "Torsional stiffness is GJ/L.",
    "variables": {},
    "when": "Shafts, hinges, drivetrains, couplings and torsionally compliant mounts.",
    "example": {
      "question": "If shaft length doubles?",
      "answer": "Twist doubles."
    },
    "derivation": "Elastic torsion relation.",
    "leads_to": [
      "stress_torsion"
    ],
    "tags": [
      "torsion",
      "stiffness"
    ]
  },
  {
    "id": "section_rect_I",
    "topic": "Structures & stiffness",
    "subtopic": "Stress, stiffness and stability",
    "type": "recall",
    "level": 1,
    "title": "Rectangular second moment of area",
    "prompt": "What is second moment of area for a rectangle about its centroidal bending axis?",
    "equation": "I = bh³/12",
    "answer": "Depth h is cubed. Increasing section depth is very powerful.",
    "variables": {},
    "when": "Beams, ribs, brackets, plates and section optimisation.",
    "example": {
      "question": "Double h with same b.",
      "answer": "I increases 8×."
    },
    "derivation": "Geometric integration of y²dA.",
    "leads_to": [
      "stress_bending"
    ],
    "tags": [
      "section"
    ]
  },
  {
    "id": "section_circle_I",
    "topic": "Structures & stiffness",
    "subtopic": "Stress, stiffness and stability",
    "type": "recall",
    "level": 2,
    "title": "Circular second moment of area",
    "prompt": "What is I for a solid circular section?",
    "equation": "I = πr⁴/4",
    "answer": "Bending stiffness of a round rod scales with radius⁴.",
    "variables": {},
    "when": "Rods, shafts in bending, pins and cylindrical members.",
    "example": {
      "question": "Radius increases by 20%.",
      "answer": "I increases by 1.2⁴≈2.07×."
    },
    "derivation": "Area moment of inertia for a circle.",
    "leads_to": [],
    "tags": [
      "section",
      "circle"
    ]
  },
  {
    "id": "section_tube_thin",
    "topic": "Structures & stiffness",
    "subtopic": "Stress, stiffness and stability",
    "type": "recall",
    "level": 2,
    "title": "Thin circular tube stiffness approximations",
    "prompt": "For a thin-walled circular tube, what are rough I and J?",
    "equation": "I ≈ πr³t; J ≈ 2πr³t",
    "answer": "Thin tubes put material far from the neutral axis and are mass-efficient.",
    "variables": {},
    "when": "Lightweight booms, frames, spacers, shafts and airframes.",
    "example": {
      "question": "What happens if radius increases at same wall thickness?",
      "answer": "I and J rise roughly with r³."
    },
    "derivation": "Thin-wall approximation of circular section geometry.",
    "leads_to": [],
    "tags": [
      "tube",
      "lightweight"
    ]
  },
  {
    "id": "buckling_euler",
    "topic": "Structures & stiffness",
    "subtopic": "Stress, stiffness and stability",
    "type": "recall",
    "level": 1,
    "title": "Euler buckling",
    "prompt": "What is Euler critical load for a slender column?",
    "equation": "P_cr = π²EI/(KL)²",
    "answer": "Buckling capacity is highly sensitive to unsupported length and boundary condition.",
    "variables": {},
    "when": "Slender compression members, rods, struts, standoffs and thin structures.",
    "example": {
      "question": "Length doubles.",
      "answer": "P_cr falls by 4×."
    },
    "derivation": "Elastic stability solution for ideal columns.",
    "leads_to": [
      "buckling_vs_yield"
    ],
    "tags": [
      "buckling",
      "column"
    ]
  },
  {
    "id": "buckling_vs_yield",
    "topic": "Structures & stiffness",
    "subtopic": "Stress, stiffness and stability",
    "type": "decision",
    "level": 2,
    "title": "Buckling versus yield",
    "prompt": "How do you decide whether a compression member yields or buckles first?",
    "equation": "Compare P_y = σ_yA with P_cr = π²EI/(KL)²",
    "answer": "The lower load is the governing failure mode.",
    "variables": {},
    "when": "Lightweight compression members and aerospace-style structures.",
    "example": {
      "question": "A long thin member has high material strength but low EI/L².",
      "answer": "Buckling is likely before yield."
    },
    "derivation": "Compare material capacity with stability capacity.",
    "leads_to": [],
    "tags": [
      "buckling",
      "yield"
    ]
  },
  {
    "id": "thermal_stress",
    "topic": "Structures & stiffness",
    "subtopic": "Stress, stiffness and stability",
    "type": "recall",
    "level": 2,
    "title": "Thermal stress if constrained",
    "prompt": "What stress can arise from fully constrained thermal expansion?",
    "equation": "σ_th ≈ EαΔT",
    "answer": "Thermal expansion is harmless when free, but dangerous when constrained.",
    "variables": {},
    "when": "Mixed materials, bonded parts, enclosures, precision assemblies.",
    "example": {
      "question": "Aluminium, E=70 GPa, α=23e-6/K, ΔT=50K",
      "answer": "σ≈70e9×23e-6×50≈80 MPa if fully constrained."
    },
    "derivation": "Free thermal strain αΔT multiplied by E when strain is blocked.",
    "leads_to": [],
    "tags": [
      "thermal-expansion",
      "stress"
    ]
  },
  {
    "id": "thermal_expansion",
    "topic": "Structures & stiffness",
    "subtopic": "Stress, stiffness and stability",
    "type": "recall",
    "level": 1,
    "title": "Free thermal expansion",
    "prompt": "What is free thermal expansion?",
    "equation": "ΔL = αLΔT",
    "answer": "Differential expansion matters for mixed materials and precision alignment.",
    "variables": {},
    "when": "Enclosures, bearings, shafts, optics, PCBs and bonded assemblies.",
    "example": {
      "question": "L=100 mm, α=20e-6/K, ΔT=50K",
      "answer": "ΔL=0.1 mm."
    },
    "derivation": "Thermal strain ε=αΔT.",
    "leads_to": [
      "thermal_stress"
    ],
    "tags": [
      "thermal-expansion"
    ]
  },
  {
    "id": "energy_work",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "recall",
    "level": 1,
    "title": "Work by force",
    "prompt": "What is work done by a force over distance?",
    "equation": "W = ∫F·dx; constant force: W = Fd",
    "answer": "Use the component of force in the direction of motion.",
    "variables": {},
    "when": "Stopping, lifting, crushing, springs, actuators and energy transfer.",
    "example": {
      "question": "100 N over 0.2 m",
      "answer": "W=20 J."
    },
    "derivation": "Definition of mechanical work.",
    "leads_to": [
      "energy_kinetic",
      "impact_stopping_force"
    ],
    "tags": [
      "work",
      "energy"
    ]
  },
  {
    "id": "energy_kinetic",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "recall",
    "level": 1,
    "title": "Translational kinetic energy",
    "prompt": "What is kinetic energy of a moving mass?",
    "equation": "E_k = ½mv²",
    "answer": "Velocity is squared, so speed dominates impact energy.",
    "variables": {},
    "when": "Moving bodies, impacts, braking, acceleration and stopping-distance estimates.",
    "example": {
      "question": "2 kg at 10 m/s",
      "answer": "E=0.5×2×100=100 J."
    },
    "derivation": "Integrate F=ma over distance.",
    "leads_to": [
      "impact_stopping_force"
    ],
    "tags": [
      "kinetic",
      "impact"
    ]
  },
  {
    "id": "energy_rotational",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "recall",
    "level": 1,
    "title": "Rotational kinetic energy",
    "prompt": "What is kinetic energy of a rotating body?",
    "equation": "E_rot = ½Iω²",
    "answer": "Rotational inertia and speed both matter.",
    "variables": {},
    "when": "Flywheels, rotors, wheels, gears, motors and spinning shafts.",
    "example": {
      "question": "I=0.01 kg·m², ω=100 rad/s",
      "answer": "E=0.5×0.01×10000=50 J."
    },
    "derivation": "Rotational analogue of ½mv².",
    "leads_to": [
      "rot_inertia_torque"
    ],
    "tags": [
      "rotation",
      "energy"
    ]
  },
  {
    "id": "energy_grav_potential",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "recall",
    "level": 1,
    "title": "Gravitational potential energy",
    "prompt": "What is gravitational potential energy?",
    "equation": "E_p = mgh",
    "answer": "Use for drop tests and lifting energy.",
    "variables": {},
    "when": "Drop tests, hoists, vertical motion and fall energy.",
    "example": {
      "question": "1 kg dropped from 2 m",
      "answer": "E≈19.6 J."
    },
    "derivation": "Work against gravity over height h.",
    "leads_to": [
      "impact_drop_force"
    ],
    "tags": [
      "potential",
      "drop"
    ]
  },
  {
    "id": "energy_spring",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "recall",
    "level": 1,
    "title": "Spring energy",
    "prompt": "What energy is stored in a linear spring?",
    "equation": "E_s = ½kx²",
    "answer": "Energy rises with displacement squared.",
    "variables": {},
    "when": "Springs, compliant mounts, isolators, preloads and impact absorbers.",
    "example": {
      "question": "k=1000 N/m, x=0.1 m",
      "answer": "E=5 J."
    },
    "derivation": "Integrate F=kx over x.",
    "leads_to": [
      "impact_crush_energy"
    ],
    "tags": [
      "spring",
      "energy"
    ]
  },
  {
    "id": "energy_strain_axial",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "recall",
    "level": 3,
    "title": "Axial strain energy",
    "prompt": "What strain energy is stored in an axial member?",
    "equation": "U = F²L/(2EA)",
    "answer": "Useful for compliance and energy storage in elastic members.",
    "variables": {},
    "when": "Tie rods, bolts, struts and structural compliance.",
    "example": {
      "question": "If A doubles?",
      "answer": "Stored energy halves at same force."
    },
    "derivation": "From U=½Fδ and δ=FL/(EA).",
    "leads_to": [
      "stiffness_axial"
    ],
    "tags": [
      "strain-energy"
    ]
  },
  {
    "id": "impact_stopping_force",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "recall",
    "level": 1,
    "title": "Stopping force from energy",
    "prompt": "If a moving object stops over distance d, what average force is implied?",
    "equation": "F_avg = E/d = mv²/(2d)",
    "answer": "Energy method gives average force; peak depends on force-displacement curve.",
    "variables": {},
    "when": "Impact, crash stops, bumpers, foam, mounts and packaging.",
    "example": {
      "question": "1 kg at 10 m/s stopped over 20 mm",
      "answer": "F_avg = 1×100/(2×0.02)=2500 N."
    },
    "derivation": "Work done by stopping force equals kinetic energy.",
    "leads_to": [
      "shock_peak_vs_average"
    ],
    "tags": [
      "impact",
      "stopping"
    ]
  },
  {
    "id": "impact_drop_force",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "recall",
    "level": 1,
    "title": "Drop-test force estimate",
    "prompt": "For a dropped object stopped over crush distance d, what force estimate is useful?",
    "equation": "F_avg ≈ mgh/d",
    "answer": "Add mg if the deceleration is gentle; usually impact term dominates.",
    "variables": {},
    "when": "Drop tests, protective mounts, packaging and ruggedisation.",
    "example": {
      "question": "2 kg dropped 1 m, stopped over 10 mm",
      "answer": "F≈2×9.81×1/0.01≈1960 N."
    },
    "derivation": "Drop energy mgh absorbed over distance d.",
    "leads_to": [
      "impact_crush_energy"
    ],
    "tags": [
      "drop",
      "impact"
    ]
  },
  {
    "id": "impact_crush_energy",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "recall",
    "level": 2,
    "title": "Crush energy absorption",
    "prompt": "How do you calculate energy absorbed by a crush element?",
    "equation": "E_abs = ∫F(x)dx; if plateau: E_abs ≈ F_plateau d",
    "answer": "Area under the force-displacement curve is absorbed energy.",
    "variables": {},
    "when": "Foams, crush tubes, sacrificial brackets and packaging.",
    "example": {
      "question": "Plateau force 500 N over 30 mm",
      "answer": "E≈15 J."
    },
    "derivation": "Work done during deformation.",
    "leads_to": [
      "shock_peak_vs_average"
    ],
    "tags": [
      "crush",
      "energy"
    ]
  },
  {
    "id": "power_general",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "recall",
    "level": 1,
    "title": "Power from energy rate",
    "prompt": "What is the general power relation?",
    "equation": "P = dE/dt; constant: E = Pt",
    "answer": "Power is energy per unit time.",
    "variables": {},
    "when": "Motors, batteries, thermal loading, actuators and duty cycles.",
    "example": {
      "question": "300 J over 5 s",
      "answer": "P=60 W."
    },
    "derivation": "Time derivative of energy.",
    "leads_to": [
      "power_linear",
      "power_rotary"
    ],
    "tags": [
      "power"
    ]
  },
  {
    "id": "power_linear",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "recall",
    "level": 1,
    "title": "Linear mechanical power",
    "prompt": "What power is needed to apply force while moving linearly?",
    "equation": "P = Fv",
    "answer": "Mechanical power equals force times velocity.",
    "variables": {},
    "when": "Linear actuators, lifting, pushing, drag and moving loads.",
    "example": {
      "question": "200 N at 0.1 m/s",
      "answer": "P=20 W before losses."
    },
    "derivation": "Power is dW/dt = F dx/dt.",
    "leads_to": [
      "actuator_linear_power"
    ],
    "tags": [
      "power",
      "actuator"
    ]
  },
  {
    "id": "power_rotary",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "recall",
    "level": 1,
    "title": "Rotational mechanical power",
    "prompt": "What power is needed for torque at angular speed?",
    "equation": "P = τω",
    "answer": "Use ω in rad/s, not rpm.",
    "variables": {},
    "when": "Motors, shafts, gearboxes, rotors and rotary actuators.",
    "example": {
      "question": "2 N·m at 100 rad/s",
      "answer": "P=200 W."
    },
    "derivation": "Rotational analogue of P=Fv.",
    "leads_to": [
      "gear_power_torque"
    ],
    "tags": [
      "power",
      "rotary"
    ]
  },
  {
    "id": "rpm_to_rads",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "recall",
    "level": 1,
    "title": "rpm to rad/s",
    "prompt": "How do you convert rpm to angular speed?",
    "equation": "ω = 2πN/60",
    "answer": "N is speed in rpm.",
    "variables": {},
    "when": "Any motor or rotating machinery calculation.",
    "example": {
      "question": "3000 rpm",
      "answer": "ω≈314 rad/s."
    },
    "derivation": "One revolution is 2π radians, one minute is 60 seconds.",
    "leads_to": [
      "power_rotary"
    ],
    "tags": [
      "rpm",
      "units"
    ]
  },
  {
    "id": "power_lifting",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "recall",
    "level": 1,
    "title": "Power to lift",
    "prompt": "What power is needed to lift mass at vertical speed v?",
    "equation": "P = mgv",
    "answer": "This is force mg times vertical velocity.",
    "variables": {},
    "when": "Hoists, winches, climbing, drones and lifting actuators.",
    "example": {
      "question": "10 kg lifted at 0.2 m/s",
      "answer": "P≈19.6 W before losses."
    },
    "derivation": "P=Fv with F=mg.",
    "leads_to": [
      "power_linear"
    ],
    "tags": [
      "lifting",
      "power"
    ]
  },
  {
    "id": "power_efficiency",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "recall",
    "level": 1,
    "title": "Efficiency relation",
    "prompt": "How do you include efficiency?",
    "equation": "η = P_out/P_in; P_in = P_out/η",
    "answer": "Losses usually become heat, sound, vibration or fluid losses.",
    "variables": {},
    "when": "Motors, batteries, pumps, gearboxes and electronics.",
    "example": {
      "question": "100 W output at 50% efficiency",
      "answer": "Input is 200 W; losses are 100 W."
    },
    "derivation": "Efficiency is useful output divided by input.",
    "leads_to": [
      "thermal_heat_from_power"
    ],
    "tags": [
      "efficiency",
      "losses"
    ]
  },
  {
    "id": "electrical_power",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "recall",
    "level": 1,
    "title": "Electrical power",
    "prompt": "What is electrical power?",
    "equation": "P = VI",
    "answer": "For a given power, lower voltage means higher current.",
    "variables": {},
    "when": "Batteries, motors, electronics, heaters and wiring.",
    "example": {
      "question": "120 W at 12 V",
      "answer": "I=P/V=10 A."
    },
    "derivation": "Electrical energy per time from voltage and current.",
    "leads_to": [
      "battery_current"
    ],
    "tags": [
      "electrical",
      "power"
    ]
  },
  {
    "id": "resistive_loss",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "recall",
    "level": 1,
    "title": "Resistive heating",
    "prompt": "What is resistive loss in a wire or winding?",
    "equation": "P_loss = I²R",
    "answer": "Current is squared: doubling current quadruples heating.",
    "variables": {},
    "when": "Cables, connectors, motor windings, heaters and PCB traces.",
    "example": {
      "question": "I=10 A, R=0.05 Ω",
      "answer": "P=5 W."
    },
    "derivation": "Joule heating.",
    "leads_to": [
      "thermal_heat_from_power"
    ],
    "tags": [
      "electrical",
      "heating"
    ]
  },
  {
    "id": "battery_energy_wh",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "recall",
    "level": 1,
    "title": "Battery energy in Wh",
    "prompt": "How do you estimate battery energy from voltage and capacity?",
    "equation": "E_Wh = VAh; E_J = 3600E_Wh",
    "answer": "Wh is convenient; Joules are SI.",
    "variables": {},
    "when": "Battery sizing and mission-duration estimates.",
    "example": {
      "question": "22.2 V, 5 Ah pack",
      "answer": "E≈111 Wh≈400 kJ."
    },
    "derivation": "Charge capacity times voltage.",
    "leads_to": [
      "electrical_power"
    ],
    "tags": [
      "battery",
      "energy"
    ]
  },
  {
    "id": "battery_current",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "recall",
    "level": 1,
    "title": "Battery current draw",
    "prompt": "How do you estimate current draw for a power load?",
    "equation": "I = P/V; with efficiency: I = P_out/(ηV)",
    "answer": "Check current limits, connectors, wires and thermal consequences.",
    "variables": {},
    "when": "Batteries, motor controllers, power electronics.",
    "example": {
      "question": "500 W output, η=0.8, V=25 V",
      "answer": "I=500/(0.8×25)=25 A."
    },
    "derivation": "Rearrange P=VI and include efficiency.",
    "leads_to": [
      "resistive_loss"
    ],
    "tags": [
      "battery",
      "current"
    ]
  },
  {
    "id": "capacitor_energy",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "recall",
    "level": 2,
    "title": "Capacitor energy",
    "prompt": "What energy is stored in a capacitor?",
    "equation": "E = ½CV²",
    "answer": "Voltage is squared; stored energy grows rapidly with voltage.",
    "variables": {},
    "when": "Pulsed power, electronics, smoothing and brief bursts.",
    "example": {
      "question": "C=1000 µF, V=50 V",
      "answer": "E=0.5×0.001×2500=1.25 J."
    },
    "derivation": "Integrate charge-voltage relation.",
    "leads_to": [],
    "tags": [
      "capacitor",
      "energy"
    ]
  },
  {
    "id": "impulse_momentum",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "recall",
    "level": 1,
    "title": "Impulse-momentum theorem",
    "prompt": "What equation links force-time to speed change?",
    "equation": "F_avg Δt = mΔv",
    "answer": "Use when the event duration is known.",
    "variables": {},
    "when": "Shock pulses, impacts, sudden stops and acceleration bursts.",
    "example": {
      "question": "0.2 kg changes speed by 20 m/s in 2 ms",
      "answer": "F=0.2×20/0.002=2000 N."
    },
    "derivation": "Integrate F=ma over time.",
    "leads_to": [
      "shock_pulse_triangle"
    ],
    "tags": [
      "impulse",
      "shock"
    ]
  },
  {
    "id": "momentum_conservation",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "recall",
    "level": 2,
    "title": "Linear momentum conservation",
    "prompt": "What is conserved in a closed collision system?",
    "equation": "Σm u = Σm v",
    "answer": "Momentum may be conserved even when kinetic energy is lost.",
    "variables": {},
    "when": "Collisions, separation, rebound and coupled moving bodies.",
    "example": {
      "question": "Two objects stick together after impact.",
      "answer": "Use m1u1 + m2u2 = (m1+m2)vf."
    },
    "derivation": "Newton’s third law/internal forces cancel.",
    "leads_to": [
      "coefficient_restitution"
    ],
    "tags": [
      "momentum",
      "collision"
    ]
  },
  {
    "id": "coefficient_restitution",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "recall",
    "level": 2,
    "title": "Coefficient of restitution",
    "prompt": "What measures rebound in a 1D collision?",
    "equation": "e = (v₂ − v₁)/(u₁ − u₂)",
    "answer": "e=1 elastic, e=0 sticking/plastic.",
    "variables": {},
    "when": "Bounces, rebound, impacts and energy loss estimates.",
    "example": {
      "question": "e close to zero.",
      "answer": "Little rebound; much kinetic energy lost to deformation/heat/sound."
    },
    "derivation": "Ratio of relative separation speed to approach speed.",
    "leads_to": [],
    "tags": [
      "collision",
      "rebound"
    ]
  },
  {
    "id": "angular_impulse",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "recall",
    "level": 2,
    "title": "Angular impulse",
    "prompt": "What is the rotational analogue of impulse?",
    "equation": "τ_avg Δt = IΔω",
    "answer": "Use for spin-up/down over a known time.",
    "variables": {},
    "when": "Rotors, wheels, reaction masses, hinges and fast-actuating mechanisms.",
    "example": {
      "question": "I=0.02 kgm², Δω=100 rad/s in 0.5 s",
      "answer": "τ=4 N·m."
    },
    "derivation": "Integrate τ=Iα over time.",
    "leads_to": [
      "power_rotary"
    ],
    "tags": [
      "angular",
      "impulse"
    ]
  },
  {
    "id": "shock_peak_vs_average",
    "topic": "Energy, power & impulse",
    "subtopic": "Energy and time-rate balances",
    "type": "decision",
    "level": 2,
    "title": "Peak versus average shock force",
    "prompt": "Energy/impulse often gives average force. How do pulse shapes alter peak force?",
    "equation": "Rectangular: F_peak=F_avg; triangular: F_peak≈2F_avg; half-sine: F_peak≈1.57F_avg",
    "answer": "Peak design load depends on pulse shape, stiffness and damping.",
    "variables": {},
    "when": "Shock testing, crash events, mounts and fragile components.",
    "example": {
      "question": "Average shock force is 1000 N and pulse is triangular.",
      "answer": "Peak is about 2000 N."
    },
    "derivation": "Same impulse or energy distributed differently in time/displacement.",
    "leads_to": [],
    "tags": [
      "shock",
      "peak-force"
    ]
  },
  {
    "id": "thermal_heat_from_power",
    "topic": "Thermal",
    "subtopic": "Heat storage and heat transfer",
    "type": "recall",
    "level": 1,
    "title": "Heat generated from power",
    "prompt": "How much heat is generated by constant power over time?",
    "equation": "Q = Pt",
    "answer": "If losses become heat, loss power times duration gives heat input.",
    "variables": {},
    "when": "Motors, electronics, batteries, brakes, clutches and resistors.",
    "example": {
      "question": "15 W for 120 s",
      "answer": "Q=1800 J."
    },
    "derivation": "Power is energy per unit time.",
    "leads_to": [
      "thermal_adiabatic_rise"
    ],
    "tags": [
      "thermal",
      "power"
    ]
  },
  {
    "id": "thermal_adiabatic_rise",
    "topic": "Thermal",
    "subtopic": "Heat storage and heat transfer",
    "type": "recall",
    "level": 1,
    "title": "Adiabatic temperature rise",
    "prompt": "For a short event with little heat loss, what is temperature rise?",
    "equation": "ΔT = Q/(mc_p) = Pt/(mc_p)",
    "answer": "Good first check for short-duration operation.",
    "variables": {},
    "when": "Short motor bursts, electronics, batteries and thermal mass sizing.",
    "example": {
      "question": "20 W for 60 s into 0.1 kg aluminium",
      "answer": "ΔT=1200/(0.1×900)=13.3 °C."
    },
    "derivation": "Heat capacity stores energy as temperature rise.",
    "leads_to": [
      "thermal_lumped_transient"
    ],
    "tags": [
      "temperature",
      "heat-capacity"
    ]
  },
  {
    "id": "thermal_conduction",
    "topic": "Thermal",
    "subtopic": "Heat storage and heat transfer",
    "type": "recall",
    "level": 1,
    "title": "Conduction through a slab",
    "prompt": "What is conductive heat flow through material thickness L?",
    "equation": "Q̇ = kAΔT/L",
    "answer": "Better conduction with higher k, larger area and shorter path.",
    "variables": {},
    "when": "Heat sinks, housings, pads, PCB paths and walls.",
    "example": {
      "question": "k=200 W/mK, A=0.001m², L=2mm, ΔT=10K",
      "answer": "Q̇=200×0.001×10/0.002=1000 W."
    },
    "derivation": "Fourier’s law for 1D conduction.",
    "leads_to": [
      "thermal_resistance"
    ],
    "tags": [
      "conduction",
      "thermal"
    ]
  },
  {
    "id": "thermal_convection",
    "topic": "Thermal",
    "subtopic": "Heat storage and heat transfer",
    "type": "recall",
    "level": 1,
    "title": "Convection heat transfer",
    "prompt": "What is convective heat rejection?",
    "equation": "Q̇ = hA(T − T∞)",
    "answer": "h can vary wildly with flow regime and geometry.",
    "variables": {},
    "when": "Cooling of housings, electronics, heat sinks and external surfaces.",
    "example": {
      "question": "h=20 W/m²K, A=0.05m², ΔT=30K",
      "answer": "Q̇=30 W."
    },
    "derivation": "Newton’s law of cooling.",
    "leads_to": [
      "thermal_time_constant"
    ],
    "tags": [
      "convection",
      "cooling"
    ]
  },
  {
    "id": "thermal_resistance",
    "topic": "Thermal",
    "subtopic": "Heat storage and heat transfer",
    "type": "recall",
    "level": 1,
    "title": "Thermal resistance",
    "prompt": "How do you write heat flow using thermal resistance?",
    "equation": "Q̇ = ΔT/R_th",
    "answer": "Thermal resistances in series add, like electrical resistors.",
    "variables": {},
    "when": "Conduction chains, interface pads, housings, heat sinks and air gaps.",
    "example": {
      "question": "R=2 K/W, heat=10 W",
      "answer": "ΔT=20 K."
    },
    "derivation": "Analogy between heat flow and current flow.",
    "leads_to": [
      "thermal_conduction",
      "thermal_convection"
    ],
    "tags": [
      "thermal-resistance"
    ]
  },
  {
    "id": "thermal_resistance_cond_conv",
    "topic": "Thermal",
    "subtopic": "Heat storage and heat transfer",
    "type": "recall",
    "level": 2,
    "title": "Conduction and convection resistance",
    "prompt": "What are the common thermal resistances?",
    "equation": "R_cond = L/(kA); R_conv = 1/(hA)",
    "answer": "Use these to build a thermal network.",
    "variables": {},
    "when": "Electronics cooling, enclosure design and heat sink paths.",
    "example": {
      "question": "Double area A.",
      "answer": "Both conduction and convection resistances roughly halve."
    },
    "derivation": "Rearranged conduction and convection laws.",
    "leads_to": [
      "thermal_resistance"
    ],
    "tags": [
      "thermal-network"
    ]
  },
  {
    "id": "thermal_lumped_transient",
    "topic": "Thermal",
    "subtopic": "Heat storage and heat transfer",
    "type": "recall",
    "level": 2,
    "title": "Lumped thermal transient",
    "prompt": "What is the lumped thermal ODE?",
    "equation": "mc_p dT/dt = Q̇_in − hA(T−T∞)",
    "answer": "Use if internal temperature is approximately uniform.",
    "variables": {},
    "when": "Small metal housings, electronics blocks and simple transient estimates.",
    "example": {
      "question": "What happens initially at ambient?",
      "answer": "Heat loss term is zero initially; dT/dt≈Q̇_in/(mc_p)."
    },
    "derivation": "Heat balance with convective heat rejection.",
    "leads_to": [
      "thermal_time_constant"
    ],
    "tags": [
      "transient",
      "thermal"
    ]
  },
  {
    "id": "thermal_time_constant",
    "topic": "Thermal",
    "subtopic": "Heat storage and heat transfer",
    "type": "recall",
    "level": 2,
    "title": "Thermal time constant",
    "prompt": "What is the thermal time constant for lumped convection?",
    "equation": "τ = mc_p/(hA)",
    "answer": "Compare event duration with τ.",
    "variables": {},
    "when": "Duty cycles, short missions, warm-up and cooldown.",
    "example": {
      "question": "Large mass, small area.",
      "answer": "Long time constant; temperature changes slowly."
    },
    "derivation": "From lumped transient ODE.",
    "leads_to": [
      "thermal_adiabatic_rise"
    ],
    "tags": [
      "time-constant"
    ]
  },
  {
    "id": "thermal_steady_state_rise",
    "topic": "Thermal",
    "subtopic": "Heat storage and heat transfer",
    "type": "recall",
    "level": 2,
    "title": "Steady-state convective temperature rise",
    "prompt": "What is steady-state temperature rise with convection?",
    "equation": "ΔT_ss = Q̇/(hA)",
    "answer": "Only valid if operation lasts long enough to approach steady state.",
    "variables": {},
    "when": "Continuous electronics cooling, motors and housings.",
    "example": {
      "question": "Q=25 W, hA=1 W/K",
      "answer": "ΔT_ss=25 K."
    },
    "derivation": "Set heat storage term to zero in heat balance.",
    "leads_to": [
      "thermal_time_constant"
    ],
    "tags": [
      "steady-state",
      "thermal"
    ]
  },
  {
    "id": "thermal_radiation",
    "topic": "Thermal",
    "subtopic": "Heat storage and heat transfer",
    "type": "recall",
    "level": 3,
    "title": "Radiation heat transfer",
    "prompt": "What is the grey-body radiation heat transfer expression?",
    "equation": "Q̇_rad = εσA(T⁴ − T∞⁴)",
    "answer": "Radiation matters more at high temperature or poor convection.",
    "variables": {},
    "when": "Hot surfaces, vacuum/low-airflow environments and high-temperature components.",
    "example": {
      "question": "At modest electronics temperatures?",
      "answer": "Often smaller than convection, but check if airflow is poor."
    },
    "derivation": "Stefan-Boltzmann law with emissivity.",
    "leads_to": [],
    "tags": [
      "radiation",
      "thermal"
    ]
  },
  {
    "id": "thermal_contact_resistance",
    "topic": "Thermal",
    "subtopic": "Heat storage and heat transfer",
    "type": "decision",
    "level": 2,
    "title": "Thermal interface/contact resistance",
    "prompt": "What hidden thermal bottleneck often dominates assemblies?",
    "equation": "Q̇ = ΔT/R_contact",
    "answer": "Interfaces, pads, air gaps, pressure and surface finish can dominate.",
    "variables": {},
    "when": "PCB-to-housing paths, heat sink pads, bolted metal contacts.",
    "example": {
      "question": "A heat sink has high k but poor contact.",
      "answer": "The interface can dominate total thermal resistance."
    },
    "derivation": "Real contacts touch at asperities; gaps add resistance.",
    "leads_to": [
      "thermal_resistance"
    ],
    "tags": [
      "thermal-interface"
    ]
  },
  {
    "id": "thermal_biot",
    "topic": "Thermal",
    "subtopic": "Heat storage and heat transfer",
    "type": "decision",
    "level": 3,
    "title": "Lumped capacitance validity",
    "prompt": "When is lumped thermal analysis reasonable?",
    "equation": "Bi = hL_c/k ≲ 0.1",
    "answer": "Small Biot number means internal conduction is fast versus surface convection.",
    "variables": {},
    "when": "Deciding if a part can be approximated as uniform temperature.",
    "example": {
      "question": "Aluminium block in air.",
      "answer": "Often plausible because k is high and h is modest."
    },
    "derivation": "Ratio of internal conduction resistance to external convection resistance.",
    "leads_to": [
      "thermal_lumped_transient"
    ],
    "tags": [
      "Biot",
      "thermal"
    ]
  },
  {
    "id": "thermal_battery_heat",
    "topic": "Thermal",
    "subtopic": "Heat storage and heat transfer",
    "type": "decision",
    "level": 2,
    "title": "Battery heat generation estimate",
    "prompt": "What first estimate captures internal battery heating?",
    "equation": "P_loss ≈ I²R_internal",
    "answer": "At high current, internal resistance heating can dominate.",
    "variables": {},
    "when": "Batteries, high-power bursts and duty-cycle checks.",
    "example": {
      "question": "I doubles.",
      "answer": "Internal heating increases 4×."
    },
    "derivation": "Joule heating in internal resistance.",
    "leads_to": [
      "thermal_adiabatic_rise"
    ],
    "tags": [
      "battery",
      "thermal"
    ]
  },
  {
    "id": "flow_continuity",
    "topic": "Fluids & aero",
    "subtopic": "Flow, drag and pressure",
    "type": "recall",
    "level": 1,
    "title": "Incompressible continuity",
    "prompt": "What is continuity for incompressible flow?",
    "equation": "A₁v₁ = A₂v₂",
    "answer": "If area decreases, velocity increases.",
    "variables": {},
    "when": "Ducts, nozzles, cooling channels, pipes and inlets.",
    "example": {
      "question": "Area halves.",
      "answer": "Velocity doubles for same volumetric flow."
    },
    "derivation": "Mass conservation with constant density.",
    "leads_to": [
      "flow_mass_rate"
    ],
    "tags": [
      "continuity",
      "flow"
    ]
  },
  {
    "id": "flow_mass_rate",
    "topic": "Fluids & aero",
    "subtopic": "Flow, drag and pressure",
    "type": "recall",
    "level": 1,
    "title": "Mass flow rate",
    "prompt": "How do you calculate mass flow?",
    "equation": "ṁ = ρQ = ρAv",
    "answer": "Use density, area and velocity.",
    "variables": {},
    "when": "Cooling flow, fan estimates, residence time and fluid transport.",
    "example": {
      "question": "ρ=1.2, A=0.01, v=5",
      "answer": "ṁ=0.06 kg/s."
    },
    "derivation": "Mass per unit time crossing an area.",
    "leads_to": [
      "fluid_power"
    ],
    "tags": [
      "mass-flow"
    ]
  },
  {
    "id": "bernoulli_basic",
    "topic": "Fluids & aero",
    "subtopic": "Flow, drag and pressure",
    "type": "recall",
    "level": 2,
    "title": "Bernoulli equation",
    "prompt": "What is the simple Bernoulli equation?",
    "equation": "p + ½ρV² + ρgh = constant",
    "answer": "Only use carefully: steady, inviscid, along streamline, no pump/loss terms.",
    "variables": {},
    "when": "Pressure-speed-height estimates, inlets, nozzles and sanity checks.",
    "example": {
      "question": "Horizontal flow speeds up.",
      "answer": "Static pressure tends to fall if losses are ignored."
    },
    "derivation": "Energy conservation per unit volume.",
    "leads_to": [
      "dynamic_pressure"
    ],
    "tags": [
      "Bernoulli",
      "pressure"
    ]
  },
  {
    "id": "dynamic_pressure",
    "topic": "Fluids & aero",
    "subtopic": "Flow, drag and pressure",
    "type": "recall",
    "level": 1,
    "title": "Dynamic pressure",
    "prompt": "What is dynamic pressure?",
    "equation": "q = ½ρV²",
    "answer": "This is the central aero scaling term.",
    "variables": {},
    "when": "Drag, lift, fin loads, control surfaces and speed-squared loads.",
    "example": {
      "question": "Air density 1.2, speed 50 m/s",
      "answer": "q=0.5×1.2×2500=1500 Pa."
    },
    "derivation": "Kinetic energy per unit volume of flow.",
    "leads_to": [
      "drag_force",
      "lift_force"
    ],
    "tags": [
      "aero",
      "dynamic-pressure"
    ]
  },
  {
    "id": "drag_force",
    "topic": "Fluids & aero",
    "subtopic": "Flow, drag and pressure",
    "type": "recall",
    "level": 1,
    "title": "Drag force",
    "prompt": "What is drag force?",
    "equation": "D = ½ρV²C_DA = qC_DA",
    "answer": "Drag scales with speed squared if C_D is roughly constant.",
    "variables": {},
    "when": "Moving bodies, protrusions, vehicles, external parts and aero loads.",
    "example": {
      "question": "q=1500 Pa, Cd=1, A=0.01 m²",
      "answer": "D=15 N."
    },
    "derivation": "Dynamic pressure times coefficient times reference area.",
    "leads_to": [
      "drag_power"
    ],
    "tags": [
      "drag",
      "aero"
    ]
  },
  {
    "id": "lift_force",
    "topic": "Fluids & aero",
    "subtopic": "Flow, drag and pressure",
    "type": "recall",
    "level": 1,
    "title": "Lift or side force",
    "prompt": "What is a generic aero lift/side force estimate?",
    "equation": "L = ½ρV²C_LA = qC_LA",
    "answer": "Useful for fins, vanes, wings and side loads.",
    "variables": {},
    "when": "Control surfaces, stabilisers, aero tabs and crosswind loads.",
    "example": {
      "question": "q=2000 Pa, CL=0.5, A=0.02 m²",
      "answer": "L=20 N."
    },
    "derivation": "Dynamic pressure times lift coefficient and reference area.",
    "leads_to": [
      "actuator_hinge_moment"
    ],
    "tags": [
      "lift",
      "aero"
    ]
  },
  {
    "id": "drag_power",
    "topic": "Fluids & aero",
    "subtopic": "Flow, drag and pressure",
    "type": "recall",
    "level": 1,
    "title": "Drag power",
    "prompt": "What power is needed to overcome drag?",
    "equation": "P_drag = DV = ½ρV³C_DA",
    "answer": "Drag power scales with V³.",
    "variables": {},
    "when": "Vehicles, fans, external drag penalties and speed trade-offs.",
    "example": {
      "question": "Speed doubles.",
      "answer": "Drag force 4×; drag power 8×."
    },
    "derivation": "Power = force × velocity.",
    "leads_to": [
      "power_linear"
    ],
    "tags": [
      "drag",
      "power",
      "scaling"
    ]
  },
  {
    "id": "reynolds_number",
    "topic": "Fluids & aero",
    "subtopic": "Flow, drag and pressure",
    "type": "recall",
    "level": 1,
    "title": "Reynolds number",
    "prompt": "What is Reynolds number?",
    "equation": "Re = ρVD/μ = VD/ν",
    "answer": "It compares inertial to viscous effects.",
    "variables": {},
    "when": "Flow regime, drag coefficient, heat transfer and scaling tests.",
    "example": {
      "question": "Higher V or D.",
      "answer": "Re increases; inertia/turbulence more likely."
    },
    "derivation": "Non-dimensional ratio of inertial to viscous forces.",
    "leads_to": [],
    "tags": [
      "Reynolds",
      "flow-regime"
    ]
  },
  {
    "id": "pressure_loss_darcy",
    "topic": "Fluids & aero",
    "subtopic": "Flow, drag and pressure",
    "type": "recall",
    "level": 2,
    "title": "Darcy-Weisbach pressure loss",
    "prompt": "What is major pressure loss in a pipe/duct?",
    "equation": "Δp = f(L/D)(½ρV²)",
    "answer": "Longer, narrower, faster flows have higher pressure loss.",
    "variables": {},
    "when": "Ducts, pipes, cooling channels and flow restrictions.",
    "example": {
      "question": "Velocity doubles.",
      "answer": "Pressure loss roughly 4× if f unchanged."
    },
    "derivation": "Wall friction loss proportional to dynamic pressure and L/D.",
    "leads_to": [
      "fluid_power"
    ],
    "tags": [
      "pressure-loss"
    ]
  },
  {
    "id": "minor_loss",
    "topic": "Fluids & aero",
    "subtopic": "Flow, drag and pressure",
    "type": "recall",
    "level": 2,
    "title": "Minor loss equation",
    "prompt": "What pressure drop comes from fittings/entries/bends?",
    "equation": "Δp = K(½ρV²)",
    "answer": "Minor losses often dominate compact ducting.",
    "variables": {},
    "when": "Bends, valves, expansions, contractions, grilles and inlets.",
    "example": {
      "question": "K=2, q=500 Pa",
      "answer": "Δp=1000 Pa."
    },
    "derivation": "Loss coefficient times dynamic pressure.",
    "leads_to": [
      "fluid_power"
    ],
    "tags": [
      "minor-loss"
    ]
  },
  {
    "id": "fluid_power",
    "topic": "Fluids & aero",
    "subtopic": "Flow, drag and pressure",
    "type": "recall",
    "level": 1,
    "title": "Fluid power",
    "prompt": "What power is required to move flow through pressure rise/drop?",
    "equation": "P = ΔpQ",
    "answer": "Include efficiency for pump/fan input power.",
    "variables": {},
    "when": "Pumps, fans, pneumatics, hydraulics and cooling systems.",
    "example": {
      "question": "Δp=1000 Pa, Q=0.02 m³/s",
      "answer": "P=20 W before efficiency."
    },
    "derivation": "Pressure is energy per unit volume.",
    "leads_to": [
      "power_efficiency"
    ],
    "tags": [
      "fluid-power"
    ]
  },
  {
    "id": "hydrostatic_pressure",
    "topic": "Fluids & aero",
    "subtopic": "Flow, drag and pressure",
    "type": "recall",
    "level": 1,
    "title": "Hydrostatic pressure",
    "prompt": "What pressure comes from fluid depth?",
    "equation": "p = ρgh",
    "answer": "Gauge pressure increases linearly with depth.",
    "variables": {},
    "when": "Tanks, reservoirs, submerged components and static fluids.",
    "example": {
      "question": "Water depth 2 m",
      "answer": "p≈1000×9.81×2≈19.6 kPa."
    },
    "derivation": "Force balance on a static fluid column.",
    "leads_to": [
      "pressure_force"
    ],
    "tags": [
      "hydrostatic"
    ]
  },
  {
    "id": "aero_moment_from_force",
    "topic": "Fluids & aero",
    "subtopic": "Flow, drag and pressure",
    "type": "chain",
    "level": 1,
    "title": "Aero force to moment",
    "prompt": "Once you estimate aero force, how do you estimate moment?",
    "equation": "M = F × lever arm",
    "answer": "Use centre of pressure offset from hinge/support.",
    "variables": {},
    "when": "Fins, vanes, brackets, fairings and control surfaces.",
    "example": {
      "question": "F=20 N at 40 mm",
      "answer": "M=0.8 N·m."
    },
    "derivation": "Moment from force applied at distance.",
    "leads_to": [
      "actuator_hinge_moment"
    ],
    "tags": [
      "aero",
      "moment"
    ]
  },
  {
    "id": "cooling_heat_capacity_air",
    "topic": "Fluids & aero",
    "subtopic": "Flow, drag and pressure",
    "type": "recall",
    "level": 2,
    "title": "Air cooling heat capacity",
    "prompt": "How much heat can a mass flow of air carry?",
    "equation": "Q̇ = ṁc_pΔT",
    "answer": "Convective cooling can be limited by available mass flow and allowed air temperature rise.",
    "variables": {},
    "when": "Forced-air cooling and ducted electronics.",
    "example": {
      "question": "ṁ=0.02 kg/s, cp=1000 J/kgK, ΔT=10K",
      "answer": "Q̇≈200 W."
    },
    "derivation": "Energy balance on flowing fluid.",
    "leads_to": [
      "flow_mass_rate"
    ],
    "tags": [
      "cooling",
      "air"
    ]
  },
  {
    "id": "vibration_sdofo",
    "topic": "Vibration, shock & fatigue",
    "subtopic": "Dynamic response and repeated loading",
    "type": "recall",
    "level": 2,
    "title": "Single-degree oscillator",
    "prompt": "What is the standard mass-spring-damper equation?",
    "equation": "mẍ + cẋ + kx = F(t)",
    "answer": "This is the starting model for vibration and isolation.",
    "variables": {},
    "when": "Sensors, mounts, brackets, electronics and rotating machinery.",
    "example": {
      "question": "What terms represent energy storage and dissipation?",
      "answer": "m and k store kinetic/elastic energy; c dissipates energy."
    },
    "derivation": "Force balance on mass with spring and damper.",
    "leads_to": [
      "vibration_natural_frequency",
      "damping_ratio"
    ],
    "tags": [
      "vibration",
      "SDOF"
    ]
  },
  {
    "id": "vibration_natural_frequency",
    "topic": "Vibration, shock & fatigue",
    "subtopic": "Dynamic response and repeated loading",
    "type": "recall",
    "level": 1,
    "title": "Natural frequency",
    "prompt": "What is natural frequency of a simple mass-spring system?",
    "equation": "f_n = (1/2π)√(k/m)",
    "answer": "Higher stiffness raises f_n; higher mass lowers f_n.",
    "variables": {},
    "when": "Vibration, mounts, brackets, sensors and resonance checks.",
    "example": {
      "question": "Stiffness increases 4×.",
      "answer": "Natural frequency doubles."
    },
    "derivation": "From undamped SDOF equation.",
    "leads_to": [
      "damping_ratio"
    ],
    "tags": [
      "natural-frequency"
    ]
  },
  {
    "id": "damping_ratio",
    "topic": "Vibration, shock & fatigue",
    "subtopic": "Dynamic response and repeated loading",
    "type": "recall",
    "level": 2,
    "title": "Damping ratio",
    "prompt": "What is damping ratio for an SDOF system?",
    "equation": "ζ = c/(2√(km))",
    "answer": "Damping reduces resonance amplification but does not remove the need to place natural frequencies wisely.",
    "variables": {},
    "when": "Vibration isolation, shock mounts and resonant structures.",
    "example": {
      "question": "Low damping near resonance.",
      "answer": "Large amplification possible."
    },
    "derivation": "Compare damping coefficient to critical damping.",
    "leads_to": [
      "isolation_frequency_ratio"
    ],
    "tags": [
      "damping"
    ]
  },
  {
    "id": "static_deflection_frequency",
    "topic": "Vibration, shock & fatigue",
    "subtopic": "Dynamic response and repeated loading",
    "type": "recall",
    "level": 2,
    "title": "Natural frequency from static deflection",
    "prompt": "For a vertical spring-mass, how can you estimate f_n from static deflection?",
    "equation": "f_n = (1/2π)√(g/δ)",
    "answer": "Soft isolators have large static deflection and low natural frequency.",
    "variables": {},
    "when": "Rough isolation mount estimates.",
    "example": {
      "question": "δ=10 mm",
      "answer": "f_n≈(1/6.28)√(9.81/0.01)≈5 Hz."
    },
    "derivation": "Combine δ=mg/k with f_n=(1/2π)√(k/m).",
    "leads_to": [
      "vibration_natural_frequency"
    ],
    "tags": [
      "isolation",
      "frequency"
    ]
  },
  {
    "id": "isolation_frequency_ratio",
    "topic": "Vibration, shock & fatigue",
    "subtopic": "Dynamic response and repeated loading",
    "type": "decision",
    "level": 2,
    "title": "Isolation frequency ratio",
    "prompt": "When does vibration isolation help?",
    "equation": "Good isolation when excitation frequency ≫ natural frequency; resonance when near f_n",
    "answer": "Isolation can amplify near resonance.",
    "variables": {},
    "when": "Mounts, electronics, sensors, cameras and rotating equipment.",
    "example": {
      "question": "Excitation at 2–3× f_n.",
      "answer": "Transmissibility usually starts to improve above √2× natural frequency, depending on damping."
    },
    "derivation": "Base-excited oscillator behaviour.",
    "leads_to": [
      "damping_ratio"
    ],
    "tags": [
      "isolation"
    ]
  },
  {
    "id": "fatigue_alternating_mean",
    "topic": "Vibration, shock & fatigue",
    "subtopic": "Dynamic response and repeated loading",
    "type": "recall",
    "level": 2,
    "title": "Alternating and mean stress",
    "prompt": "How do you compute alternating and mean stress?",
    "equation": "σ_a=(σ_max−σ_min)/2; σ_m=(σ_max+σ_min)/2",
    "answer": "Fatigue depends strongly on stress range, mean stress and stress concentration.",
    "variables": {},
    "when": "Cyclic loads, vibration, rotating parts and repeated shock.",
    "example": {
      "question": "σmax=100 MPa, σmin=20 MPa",
      "answer": "σa=40 MPa, σm=60 MPa."
    },
    "derivation": "Definitions from stress cycle extrema.",
    "leads_to": [
      "goodman_relation"
    ],
    "tags": [
      "fatigue",
      "stress"
    ]
  },
  {
    "id": "goodman_relation",
    "topic": "Vibration, shock & fatigue",
    "subtopic": "Dynamic response and repeated loading",
    "type": "recall",
    "level": 3,
    "title": "Goodman fatigue criterion",
    "prompt": "What is a simple mean-stress fatigue check?",
    "equation": "σ_a/S_e + σ_m/S_u ≤ 1/FoS",
    "answer": "Useful conceptual check; real fatigue needs material data and detail factors.",
    "variables": {},
    "when": "Cyclic loading with nonzero mean stress.",
    "example": {
      "question": "High tensile mean stress.",
      "answer": "Reduces allowable alternating stress."
    },
    "derivation": "Empirical relation linking endurance and ultimate strength.",
    "leads_to": [
      "fatigue_alternating_mean"
    ],
    "tags": [
      "fatigue",
      "Goodman"
    ]
  },
  {
    "id": "miner_rule",
    "topic": "Vibration, shock & fatigue",
    "subtopic": "Dynamic response and repeated loading",
    "type": "recall",
    "level": 3,
    "title": "Miner’s rule",
    "prompt": "How do you estimate cumulative fatigue damage?",
    "equation": "D = Σ(n_i/N_i); failure risk when D≈1",
    "answer": "Approximate linear damage accumulation.",
    "variables": {},
    "when": "Variable-amplitude loading and duty-cycle estimates.",
    "example": {
      "question": "Half of life at one load and half at another.",
      "answer": "Damage fractions add."
    },
    "derivation": "Empirical fatigue damage rule.",
    "leads_to": [
      "fatigue_alternating_mean"
    ],
    "tags": [
      "fatigue",
      "damage"
    ]
  },
  {
    "id": "stress_concentration",
    "topic": "Vibration, shock & fatigue",
    "subtopic": "Dynamic response and repeated loading",
    "type": "recall",
    "level": 2,
    "title": "Stress concentration factor",
    "prompt": "How do notches/holes affect nominal stress?",
    "equation": "σ_local ≈ K_t σ_nominal",
    "answer": "Small geometric features can dominate fatigue failure.",
    "variables": {},
    "when": "Holes, fillets, shoulders, threads, keyways and sharp corners.",
    "example": {
      "question": "Kt=3, nominal 50 MPa",
      "answer": "Local elastic stress ≈150 MPa."
    },
    "derivation": "Elastic concentration of stress around geometry changes.",
    "leads_to": [
      "fatigue_alternating_mean"
    ],
    "tags": [
      "stress-concentration"
    ]
  },
  {
    "id": "rotating_imbalance",
    "topic": "Vibration, shock & fatigue",
    "subtopic": "Dynamic response and repeated loading",
    "type": "recall",
    "level": 2,
    "title": "Rotating imbalance force",
    "prompt": "What force comes from rotating imbalance?",
    "equation": "F = m_e r ω²",
    "answer": "Imbalance force grows with speed squared.",
    "variables": {},
    "when": "Rotors, fans, wheels, propellers and motors.",
    "example": {
      "question": "Speed doubles.",
      "answer": "Imbalance force increases 4×."
    },
    "derivation": "Centripetal force of eccentric mass.",
    "leads_to": [
      "vibration_natural_frequency"
    ],
    "tags": [
      "imbalance",
      "vibration"
    ]
  },
  {
    "id": "shock_response_spectrum_concept",
    "topic": "Vibration, shock & fatigue",
    "subtopic": "Dynamic response and repeated loading",
    "type": "decision",
    "level": 3,
    "title": "Shock response spectrum concept",
    "prompt": "What does a shock response spectrum tell you conceptually?",
    "equation": "Peak response of SDOF oscillators versus natural frequency",
    "answer": "Useful for translating shock pulses into likely structural/electronics response.",
    "variables": {},
    "when": "Shock qualification, ruggedised electronics and mounts.",
    "example": {
      "question": "A component natural frequency aligns with high SRS region.",
      "answer": "Large response acceleration is possible."
    },
    "derivation": "Simulate many oscillators responding to same shock pulse.",
    "leads_to": [],
    "tags": [
      "shock",
      "SRS"
    ]
  },
  {
    "id": "joint_slip_clamp",
    "topic": "Joints, materials & manufacture",
    "subtopic": "Interfaces and practical design",
    "type": "recall",
    "level": 1,
    "title": "Bolted joint slip",
    "prompt": "For a friction-grip bolted joint, what prevents slip?",
    "equation": "F_slip ≈ μF_clamp",
    "answer": "The external shear is intended to be carried by friction before bolt bearing occurs.",
    "variables": {},
    "when": "Bolted joints under vibration and shear.",
    "example": {
      "question": "μ=0.25, clamp=4000 N",
      "answer": "Slip load≈1000 N."
    },
    "derivation": "Coulomb friction with bolt preload providing normal force.",
    "leads_to": [
      "friction_basic"
    ],
    "tags": [
      "bolted-joint",
      "friction"
    ]
  },
  {
    "id": "joint_bolt_shear",
    "topic": "Joints, materials & manufacture",
    "subtopic": "Interfaces and practical design",
    "type": "recall",
    "level": 1,
    "title": "Bolt shear stress",
    "prompt": "How do you check average shear stress in a bolt?",
    "equation": "τ = F/A_b; double shear: τ = F/(2A_b)",
    "answer": "Be clear whether the bolt is in single or double shear.",
    "variables": {},
    "when": "Pins, clevises, brackets and bolted shear joints.",
    "example": {
      "question": "Load 1000 N, bolt area 50 mm², double shear",
      "answer": "τ=1000/(2×50e-6)=10 MPa."
    },
    "derivation": "Shear force divided by shear area.",
    "leads_to": [
      "stress_shear"
    ],
    "tags": [
      "bolt",
      "shear"
    ]
  },
  {
    "id": "joint_bearing_tearout",
    "topic": "Joints, materials & manufacture",
    "subtopic": "Interfaces and practical design",
    "type": "decision",
    "level": 2,
    "title": "Bearing and tear-out in plates",
    "prompt": "If a bolted plate survives bolt shear, what else might fail?",
    "equation": "Bearing: σ_b=F/(td); also net-section tension and tear-out",
    "answer": "The surrounding material can fail before the bolt.",
    "variables": {},
    "when": "Lugs, brackets, tabs, composite inserts and thin sheet parts.",
    "example": {
      "question": "Thin plate, large bolt load.",
      "answer": "Check bearing, edge distance, tear-out and net section."
    },
    "derivation": "Load transfer through a hole creates local compressive and tensile failure modes.",
    "leads_to": [
      "stress_bearing"
    ],
    "tags": [
      "bearing",
      "tearout"
    ]
  },
  {
    "id": "joint_bolt_torque_preload",
    "topic": "Joints, materials & manufacture",
    "subtopic": "Interfaces and practical design",
    "type": "recall",
    "level": 2,
    "title": "Bolt torque-preload estimate",
    "prompt": "What rough relation links tightening torque and preload?",
    "equation": "T ≈ KFd",
    "answer": "K is a nut factor, often order 0.2 but highly variable.",
    "variables": {},
    "when": "Bolt preload estimates and joint slip checks.",
    "example": {
      "question": "T=10 N·m, d=5 mm, K=0.2",
      "answer": "F≈10/(0.2×0.005)=10 kN."
    },
    "derivation": "Empirical relation including thread and under-head friction.",
    "leads_to": [
      "joint_slip_clamp"
    ],
    "tags": [
      "bolt",
      "preload"
    ]
  },
  {
    "id": "joint_adhesive_shear_peel",
    "topic": "Joints, materials & manufacture",
    "subtopic": "Interfaces and practical design",
    "type": "decision",
    "level": 1,
    "title": "Adhesive loading mode",
    "prompt": "What adhesive load mode is usually preferred?",
    "equation": "Prefer shear/compression; avoid peel/cleavage",
    "answer": "Adhesives can be strong in shear but weak in peel.",
    "variables": {},
    "when": "Bonded joints, composite parts, electronics and housings.",
    "example": {
      "question": "A bracket peels an adhesive edge.",
      "answer": "Add geometry/features to put bond in shear or add mechanical retention."
    },
    "derivation": "Stress distribution in bonded interfaces is mode-dependent.",
    "leads_to": [],
    "tags": [
      "adhesive",
      "joint"
    ]
  },
  {
    "id": "material_specific_strength",
    "topic": "Joints, materials & manufacture",
    "subtopic": "Interfaces and practical design",
    "type": "recall",
    "level": 1,
    "title": "Specific strength",
    "prompt": "What property matters for strength-limited lightweight design?",
    "equation": "specific strength = σ/ρ",
    "answer": "High strength per density helps where mass is critical.",
    "variables": {},
    "when": "Material trade-offs for rods, links and loaded parts.",
    "example": {
      "question": "Compare steel and aluminium using only yield stress?",
      "answer": "Also divide by density; geometry and failure mode still matter."
    },
    "derivation": "Normalise strength by weight/volume penalty.",
    "leads_to": [],
    "tags": [
      "materials",
      "lightweight"
    ]
  },
  {
    "id": "material_specific_stiffness",
    "topic": "Joints, materials & manufacture",
    "subtopic": "Interfaces and practical design",
    "type": "recall",
    "level": 1,
    "title": "Specific stiffness",
    "prompt": "What property matters for stiffness-limited lightweight design?",
    "equation": "specific stiffness = E/ρ",
    "answer": "For bending, geometry often matters more than material alone.",
    "variables": {},
    "when": "Lightweight brackets, frames, booms and panels.",
    "example": {
      "question": "Carbon composite vs aluminium.",
      "answer": "Composite may offer high specific stiffness but introduces anisotropy and joint complexity."
    },
    "derivation": "Normalise modulus by density.",
    "leads_to": [
      "section_rect_I"
    ],
    "tags": [
      "materials",
      "stiffness"
    ]
  },
  {
    "id": "material_toughness",
    "topic": "Joints, materials & manufacture",
    "subtopic": "Interfaces and practical design",
    "type": "decision",
    "level": 2,
    "title": "Toughness concept",
    "prompt": "What property matters when cracks, impact or damage tolerance are critical?",
    "equation": "Fracture toughness / impact toughness",
    "answer": "Strength alone is not enough if cracks or brittle failure are plausible.",
    "variables": {},
    "when": "Impact-loaded parts, composites, notched parts and low-temperature operation.",
    "example": {
      "question": "High-strength brittle material with notch.",
      "answer": "May fail suddenly despite high nominal strength."
    },
    "derivation": "Crack growth depends on stress intensity and material toughness.",
    "leads_to": [
      "stress_concentration"
    ],
    "tags": [
      "materials",
      "toughness"
    ]
  },
  {
    "id": "manufacturing_tolerance_stack",
    "topic": "Joints, materials & manufacture",
    "subtopic": "Interfaces and practical design",
    "type": "decision",
    "level": 2,
    "title": "Tolerance stack-up",
    "prompt": "How do you estimate worst-case stack-up?",
    "equation": "Worst case: Δ_total = Σ|Δ_i|; RSS: Δ_total ≈ √ΣΔ_i²",
    "answer": "Worst-case is conservative; RSS assumes independent variation.",
    "variables": {},
    "when": "Assemblies, alignment, sliding fits, optical/sensor alignment and mechanisms.",
    "example": {
      "question": "Three independent ±0.1 mm tolerances.",
      "answer": "Worst-case ±0.3 mm; RSS ±0.173 mm."
    },
    "derivation": "Sum variations either deterministically or statistically.",
    "leads_to": [],
    "tags": [
      "tolerance",
      "manufacturing"
    ]
  },
  {
    "id": "manufacturing_process_choice",
    "topic": "Joints, materials & manufacture",
    "subtopic": "Interfaces and practical design",
    "type": "decision",
    "level": 1,
    "title": "Manufacturing process decision",
    "prompt": "What first principles guide process choice?",
    "equation": "Geometry + material + volume + tolerance + surface + cost",
    "answer": "No single equation; identify the dominant constraint.",
    "variables": {},
    "when": "Machining, moulding, additive, sheet metal, casting and composites.",
    "example": {
      "question": "Low-volume complex metal prototype.",
      "answer": "CNC or additive may beat moulding/tooling."
    },
    "derivation": "Process economics and capability constraints.",
    "leads_to": [],
    "tags": [
      "manufacturing",
      "process"
    ]
  },
  {
    "id": "differential_expansion_materials",
    "topic": "Joints, materials & manufacture",
    "subtopic": "Interfaces and practical design",
    "type": "decision",
    "level": 2,
    "title": "Differential thermal expansion",
    "prompt": "What can mixed materials do under temperature change?",
    "equation": "ΔL_difference = (α₁−α₂)LΔT",
    "answer": "Differential expansion can shear bonds, preload bearings or shift alignment.",
    "variables": {},
    "when": "Metal-plastic, metal-composite, PCB-housing and bonded assemblies.",
    "example": {
      "question": "Aluminium bonded to low-CTE composite.",
      "answer": "Temperature cycling can drive interface stress."
    },
    "derivation": "Subtract free expansions of the two materials.",
    "leads_to": [
      "thermal_expansion"
    ],
    "tags": [
      "materials",
      "thermal"
    ]
  },
  {
    "id": "chain_shock_module",
    "topic": "Interview chains",
    "subtopic": "Nested first-principles chains",
    "type": "chain",
    "level": 1,
    "title": "Shock-mounted electronics chain",
    "prompt": "A 0.3 kg module sits 80 mm from a mount and sees 40 g. What equation chain do you use?",
    "equation": "F=nmg → M=FL → σ=Mc/I → δ=FL³/(3EI) → bolt shear/bearing → f_n=(1/2π)√(k/m)",
    "answer": "First estimate inertial load, then moment, then stress/deflection and joint/dynamic checks.",
    "variables": {},
    "when": "Mounted electronics under acceleration, transport shock or vibration.",
    "example": {
      "question": "Compute first two numbers.",
      "answer": "F≈0.3×40×9.81≈118 N; M≈118×0.08≈9.4 N·m."
    },
    "derivation": "F=ma gives load; offset creates moment; section and joints carry it.",
    "leads_to": [
      "load_inertial_g",
      "stress_bending",
      "beam_deflection_cantilever"
    ],
    "tags": [
      "chain",
      "shock",
      "electronics"
    ]
  },
  {
    "id": "chain_control_surface",
    "topic": "Interview chains",
    "subtopic": "Nested first-principles chains",
    "type": "chain",
    "level": 1,
    "title": "Aero control surface actuator chain",
    "prompt": "How do you size a generic aerodynamic surface actuator from first principles?",
    "equation": "q=½ρV² → F=qCA → M=Fr → τ≈M → P=τω → I=P/(ηV_supply) → Q=P_loss t",
    "answer": "Convert speed to pressure, pressure to force, force to moment, moment/speed to power, power to electrical and thermal consequences.",
    "variables": {},
    "when": "Fins, vanes, flaps, doors and external surfaces.",
    "example": {
      "question": "What changes if speed doubles?",
      "answer": "q, F, M and τ roughly 4×; power can rise roughly 8× if speed of motion relates to flight speed/drag work."
    },
    "derivation": "Nested balance from fluid dynamic pressure through mechanics to power/thermal.",
    "leads_to": [
      "dynamic_pressure",
      "lift_force",
      "power_rotary"
    ],
    "tags": [
      "chain",
      "aero",
      "actuator"
    ]
  },
  {
    "id": "chain_motor_burst",
    "topic": "Interview chains",
    "subtopic": "Nested first-principles chains",
    "type": "chain",
    "level": 1,
    "title": "Short-duration motor burst chain",
    "prompt": "A motor delivers high load for a short burst. What equation chain should you use?",
    "equation": "P_mech=Fv or τω → P_elec=P_mech/η → I=P/V → P_loss=P_elec−P_mech → Q=P_loss t → ΔT=Q/(mc_p)",
    "answer": "Mechanical demand drives electrical input and heat rise.",
    "variables": {},
    "when": "Actuators, motors, pumps and short-duty mechanisms.",
    "example": {
      "question": "What usually matters for short bursts?",
      "answer": "Peak current, controller limit, thermal mass and winding temperature."
    },
    "derivation": "Power and efficiency determine losses; thermal mass stores heat.",
    "leads_to": [
      "power_efficiency",
      "battery_current",
      "thermal_adiabatic_rise"
    ],
    "tags": [
      "chain",
      "motor",
      "thermal"
    ]
  },
  {
    "id": "chain_drag_speed",
    "topic": "Interview chains",
    "subtopic": "Nested first-principles chains",
    "type": "chain",
    "level": 1,
    "title": "Speed-drag-power chain",
    "prompt": "What chain links speed to drag and power?",
    "equation": "V → q=½ρV² → D=qC_DA → P=DV",
    "answer": "Drag force scales with V²; drag power scales with V³.",
    "variables": {},
    "when": "Moving bodies, external features and speed trade-offs.",
    "example": {
      "question": "V increases by 20%.",
      "answer": "Drag ≈1.2²=1.44×; power≈1.2³=1.73×."
    },
    "derivation": "Dynamic pressure gives force; power is force times speed.",
    "leads_to": [
      "dynamic_pressure",
      "drag_force",
      "drag_power"
    ],
    "tags": [
      "chain",
      "drag",
      "scaling"
    ]
  },
  {
    "id": "chain_lightweight_bracket",
    "topic": "Interview chains",
    "subtopic": "Nested first-principles chains",
    "type": "chain",
    "level": 1,
    "title": "Lightweight bracket chain",
    "prompt": "A bracket is too flexible and too heavy. What hierarchy do you use?",
    "equation": "Load path → M=FL → σ=Mc/I → δ≈FL³/EI → increase I efficiently → check local buckling/joints/manufacture",
    "answer": "Keep material far from neutral axis, shorten load path, avoid local weak details.",
    "variables": {},
    "when": "Brackets, mounts, ribs and structural supports.",
    "example": {
      "question": "Best quick way to improve stiffness?",
      "answer": "Reduce unsupported length or increase section depth."
    },
    "derivation": "Bending stiffness is dominated by EI and L³.",
    "leads_to": [
      "stress_bending",
      "beam_deflection_cantilever",
      "section_rect_I"
    ],
    "tags": [
      "chain",
      "bracket"
    ]
  },
  {
    "id": "chain_battery_thermal",
    "topic": "Interview chains",
    "subtopic": "Nested first-principles chains",
    "type": "chain",
    "level": 1,
    "title": "Battery burst thermal chain",
    "prompt": "How do you estimate battery heating during a high-current burst?",
    "equation": "P_out=VI → P_loss≈I²R_internal → Q=P_loss t → ΔT=Q/(mc_p) → compare with allowable/duty cycle",
    "answer": "Current-squared heating makes bursts thermally severe.",
    "variables": {},
    "when": "Battery packs, power electronics and high-current wiring.",
    "example": {
      "question": "Current doubles.",
      "answer": "I²R heating becomes 4×."
    },
    "derivation": "Electrical loss becomes heat, heat raises temperature.",
    "leads_to": [
      "battery_current",
      "resistive_loss",
      "thermal_adiabatic_rise"
    ],
    "tags": [
      "chain",
      "battery",
      "thermal"
    ]
  },
  {
    "id": "chain_fan_cooling",
    "topic": "Interview chains",
    "subtopic": "Nested first-principles chains",
    "type": "chain",
    "level": 2,
    "title": "Forced-air cooling chain",
    "prompt": "How do you estimate if forced air can remove heat?",
    "equation": "Q̇_heat → choose ΔT_air → ṁ=Q̇/(c_pΔT) → Q=ṁ/ρ → Δp estimate → P_fan=ΔpQ/η",
    "answer": "Heat removal requires mass flow and fan pressure capability.",
    "variables": {},
    "when": "Ducted electronics, enclosures and cooling concepts.",
    "example": {
      "question": "Need remove 100 W with air rise 10 K.",
      "answer": "ṁ≈100/(1000×10)=0.01 kg/s; Q≈0.0083 m³/s at 1.2 kg/m³."
    },
    "derivation": "Energy balance on air plus fluid power.",
    "leads_to": [
      "cooling_heat_capacity_air",
      "fluid_power"
    ],
    "tags": [
      "chain",
      "cooling",
      "fan"
    ]
  },
  {
    "id": "chain_drop_mount",
    "topic": "Interview chains",
    "subtopic": "Nested first-principles chains",
    "type": "chain",
    "level": 1,
    "title": "Drop survivability chain",
    "prompt": "A product is dropped. What chain estimates mount loads?",
    "equation": "E=mgh → F_avg=E/d → choose pulse shape → F_peak → stress/joint checks",
    "answer": "Stopping distance/crush distance controls force.",
    "variables": {},
    "when": "Packaging, fragile sensors, compliant mounts and rugged design.",
    "example": {
      "question": "Increase crush distance 2×.",
      "answer": "Average stopping force halves."
    },
    "derivation": "Energy absorbed over a longer distance reduces average force.",
    "leads_to": [
      "energy_grav_potential",
      "impact_drop_force",
      "shock_peak_vs_average"
    ],
    "tags": [
      "chain",
      "drop",
      "shock"
    ]
  },
  {
    "id": "chain_vibration_sensor",
    "topic": "Interview chains",
    "subtopic": "Nested first-principles chains",
    "type": "chain",
    "level": 1,
    "title": "Sensor vibration chain",
    "prompt": "How do you reason about a sensor giving noisy data from vibration?",
    "equation": "Excitation spectrum → mount stiffness/mass → f_n=(1/2π)√(k/m) → damping/isolation → amplification/transmissibility → fatigue/connector checks",
    "answer": "Decide whether to stiffen, isolate or damp based on frequencies.",
    "variables": {},
    "when": "Sensors, cameras, electronics and measurement fixtures.",
    "example": {
      "question": "Excitation near natural frequency.",
      "answer": "Risk of amplification; damping may help but frequency placement matters."
    },
    "derivation": "Dynamic response depends on frequency ratio and damping.",
    "leads_to": [
      "vibration_natural_frequency",
      "damping_ratio",
      "isolation_frequency_ratio"
    ],
    "tags": [
      "chain",
      "vibration",
      "sensor"
    ]
  },
  {
    "id": "chain_bolted_joint_vibration",
    "topic": "Interview chains",
    "subtopic": "Nested first-principles chains",
    "type": "chain",
    "level": 2,
    "title": "Bolted joint under vibration chain",
    "prompt": "A bolted joint loosens under vibration. What checks do you run?",
    "equation": "Preload → F_slip=μF_clamp → joint slip? → bolt fatigue? → bearing/tear-out? → locking/preload retention",
    "answer": "Static shear alone is not enough in vibration.",
    "variables": {},
    "when": "Bolted assemblies in dynamic environments.",
    "example": {
      "question": "Why does preload matter?",
      "answer": "It prevents slip and reduces cyclic shear through the bolt."
    },
    "derivation": "Friction grip depends on clamp force; slip creates fretting/fatigue/loosening.",
    "leads_to": [
      "joint_slip_clamp",
      "joint_bolt_torque_preload",
      "fatigue_alternating_mean"
    ],
    "tags": [
      "chain",
      "bolt",
      "vibration"
    ]
  },
  {
    "id": "chain_pressure_panel",
    "topic": "Interview chains",
    "subtopic": "Nested first-principles chains",
    "type": "chain",
    "level": 2,
    "title": "Pressure-loaded panel chain",
    "prompt": "How do you reason about a pressure-loaded cover or panel?",
    "equation": "F=pA → resultant at centroid → M≈Fr/load distribution → σ=Mc/I → δ≈pL⁴/(EI) scaling → seal/joint checks",
    "answer": "Pressure over area creates surprisingly large forces.",
    "variables": {},
    "when": "Covers, hatches, diaphragms, pressure housings and seals.",
    "example": {
      "question": "Pressure doubles.",
      "answer": "Force, stress and deflection roughly double in linear elastic regime."
    },
    "derivation": "Pressure integrates to force; force causes bending and joint loads.",
    "leads_to": [
      "pressure_force",
      "centre_of_pressure",
      "stress_bending"
    ],
    "tags": [
      "chain",
      "pressure",
      "panel"
    ]
  },
  {
    "id": "chain_tolerance_load",
    "topic": "Interview chains",
    "subtopic": "Nested first-principles chains",
    "type": "chain",
    "level": 3,
    "title": "Tolerance-induced load chain",
    "prompt": "How can tolerances create hidden loads?",
    "equation": "Tolerance mismatch → forced displacement δ → reaction F=kδ → stress/joint preload → thermal/dynamic consequences",
    "answer": "Over-constrained assemblies can carry load even with no external force.",
    "variables": {},
    "when": "Precision assemblies, multi-point mounts and mechanisms.",
    "example": {
      "question": "A stiff part is assembled 0.2 mm out of position.",
      "answer": "F may be large if k is high: F=kδ."
    },
    "derivation": "Displacement constraints turn stiffness into load.",
    "leads_to": [
      "load_parallel_stiffness",
      "manufacturing_tolerance_stack"
    ],
    "tags": [
      "chain",
      "tolerance",
      "preload"
    ]
  },
  {
    "id": "decision_energy_vs_impulse",
    "topic": "Decision drills",
    "subtopic": "Choosing the right balance",
    "type": "decision",
    "level": 1,
    "title": "Energy or impulse?",
    "prompt": "Stopping event: you know distance, not time. Which balance?",
    "equation": "Use energy: Fd = ΔE",
    "answer": "If you know time/pulse duration instead, use impulse: FΔt = mΔv.",
    "variables": {},
    "when": "Interviews where you must choose the right first-principles balance.",
    "example": {
      "question": "Known crush distance.",
      "answer": "Use work-energy."
    },
    "derivation": "Energy is force integrated over distance; impulse is force integrated over time.",
    "leads_to": [
      "impact_stopping_force",
      "impulse_momentum"
    ],
    "tags": [
      "decision",
      "impact"
    ]
  },
  {
    "id": "decision_static_dynamic",
    "topic": "Decision drills",
    "subtopic": "Choosing the right balance",
    "type": "decision",
    "level": 1,
    "title": "Static or dynamic?",
    "prompt": "A part is mounted in a system with acceleration. Is ΣF=0 enough?",
    "equation": "Use dynamic equilibrium: ΣF = ma, or include inertial load in a quasi-static FBD.",
    "answer": "For known acceleration, inertial loads can be treated as equivalent static loads.",
    "variables": {},
    "when": "High-g loads, shocks and moving systems.",
    "example": {
      "question": "40 g load case.",
      "answer": "Equivalent inertial force F=nmg."
    },
    "derivation": "D’Alembert style: move ma to the load side for quasi-static analysis.",
    "leads_to": [
      "load_inertial_g"
    ],
    "tags": [
      "decision",
      "FBD"
    ]
  },
  {
    "id": "decision_thermal_short_long",
    "topic": "Decision drills",
    "subtopic": "Choosing the right balance",
    "type": "decision",
    "level": 1,
    "title": "Short or long thermal event?",
    "prompt": "A device dissipates heat for a short mission. What is the first thermal check?",
    "equation": "Adiabatic rise: ΔT = Pt/(mc_p)",
    "answer": "If duration is comparable to thermal time constant, include heat rejection.",
    "variables": {},
    "when": "Short bursts, duty cycles and interview sanity checks.",
    "example": {
      "question": "Event time much less than τ.",
      "answer": "Treat as near-adiabatic."
    },
    "derivation": "Compare event time to τ=mc_p/(hA).",
    "leads_to": [
      "thermal_adiabatic_rise",
      "thermal_time_constant"
    ],
    "tags": [
      "decision",
      "thermal"
    ]
  },
  {
    "id": "decision_strength_stiffness",
    "topic": "Decision drills",
    "subtopic": "Choosing the right balance",
    "type": "decision",
    "level": 1,
    "title": "Strength-limited or stiffness-limited?",
    "prompt": "A part does not break but performs badly. What check may dominate?",
    "equation": "Deflection/stiffness: δ≈FL³/(EI)",
    "answer": "Many precision/mechanism problems are stiffness-limited rather than strength-limited.",
    "variables": {},
    "when": "Brackets, sensors, mechanisms, alignment-sensitive assemblies.",
    "example": {
      "question": "Low stress but poor pointing/alignment.",
      "answer": "Stiffness or vibration may dominate."
    },
    "derivation": "Performance criteria can be tighter than yield criteria.",
    "leads_to": [
      "beam_deflection_cantilever",
      "vibration_natural_frequency"
    ],
    "tags": [
      "decision",
      "stiffness"
    ]
  },
  {
    "id": "decision_yield_buckling_fatigue",
    "topic": "Decision drills",
    "subtopic": "Choosing the right balance",
    "type": "decision",
    "level": 1,
    "title": "Which failure mode?",
    "prompt": "For a loaded part, what failure modes should you check beyond yield?",
    "equation": "Buckling, fatigue, joint slip, bearing, tear-out, fracture, thermal stress",
    "answer": "The limiting failure mode depends on geometry, loading history and environment.",
    "variables": {},
    "when": "Mechanical design reviews and technical interviews.",
    "example": {
      "question": "Slender compression member.",
      "answer": "Buckling may dominate before yield."
    },
    "derivation": "Capacity is multi-modal; compare all plausible limits.",
    "leads_to": [
      "buckling_vs_yield",
      "fatigue_alternating_mean"
    ],
    "tags": [
      "decision",
      "failure-mode"
    ]
  },
  {
    "id": "decision_power_energy",
    "topic": "Decision drills",
    "subtopic": "Choosing the right balance",
    "type": "decision",
    "level": 1,
    "title": "Power or energy?",
    "prompt": "A battery-operated actuator works briefly. What is the difference between power and energy checks?",
    "equation": "Power: can it deliver the rate? Energy: can it sustain duration?",
    "answer": "Short bursts may be power/current/thermal limited, not total-energy limited.",
    "variables": {},
    "when": "Batteries, motors and pulsed systems.",
    "example": {
      "question": "High current for 2 seconds.",
      "answer": "Check current limit, voltage sag, losses and heat, not just Wh."
    },
    "derivation": "Power is dE/dt; energy is integral of power over time.",
    "leads_to": [
      "battery_current",
      "battery_energy_wh"
    ],
    "tags": [
      "decision",
      "power"
    ]
  },
  {
    "id": "decision_stiffen_or_isolate",
    "topic": "Decision drills",
    "subtopic": "Choosing the right balance",
    "type": "decision",
    "level": 2,
    "title": "Stiffen or isolate?",
    "prompt": "For vibration, when might you stiffen instead of isolate?",
    "equation": "Stiffen to push f_n above excitation; isolate to put f_n below excitation and operate above resonance",
    "answer": "Isolation can amplify near resonance.",
    "variables": {},
    "when": "Sensor mounts, electronics and vibration-sensitive parts.",
    "example": {
      "question": "Excitation is low frequency and broadband.",
      "answer": "A very soft isolator may be impractical; stiffening may be better."
    },
    "derivation": "Frequency placement relative to excitation controls response.",
    "leads_to": [
      "vibration_natural_frequency",
      "isolation_frequency_ratio"
    ],
    "tags": [
      "decision",
      "vibration"
    ]
  }
];
