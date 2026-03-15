export interface ExerciseContent {
  description: string
  instructions: string[]
  tips: string[]
}

export const EXERCISE_CONTENT: Record<string, ExerciseContent> = {
  'barbell-bench-press': {
    description: 'A compound pressing movement targeting the chest, front delts, and triceps. One of the most effective upper body exercises for building strength and mass.',
    instructions: [
      'Lie flat on a bench with eyes under the bar. Grip the bar slightly wider than shoulder-width.',
      'Unrack the bar and hold it above your chest with arms extended.',
      'Lower the bar to your mid-chest in a controlled manner.',
      'Press the bar back up to the starting position, driving through your chest.',
    ],
    tips: [
      'Keep your shoulder blades retracted and pinched together throughout the lift.',
      'Maintain a slight arch in your lower back with feet flat on the floor.',
      'Lower the bar to nipple level, not your neck or belly.',
    ],
  },
  'incline-barbell-press': {
    description: 'An incline variation of the bench press that places greater emphasis on the upper chest and front deltoids. Performed on a bench set to 30-45 degrees.',
    instructions: [
      'Set the bench to a 30-45 degree incline. Lie back and grip the bar slightly wider than shoulder-width.',
      'Unrack the bar and position it above your upper chest.',
      'Lower the bar to your upper chest just below the collarbone.',
      'Press the bar back up to full extension.',
    ],
    tips: [
      'Use a slightly narrower grip than flat bench to reduce shoulder strain.',
      'Keep your back firmly against the bench pad.',
      'A 30-degree angle targets upper chest more effectively than steeper angles.',
    ],
  },
  'dumbbell-bench-press': {
    description: 'A chest pressing movement using dumbbells that allows a greater range of motion and independent arm work. Great for addressing strength imbalances between sides.',
    instructions: [
      'Sit on a flat bench with dumbbells on your thighs. Kick them up as you lie back.',
      'Hold the dumbbells at chest level with palms facing forward.',
      'Press the dumbbells up until your arms are extended, bringing them slightly together at the top.',
      'Lower the dumbbells back to chest level with control.',
    ],
    tips: [
      'Keep your wrists straight and directly above your elbows.',
      'Allow a deeper stretch at the bottom compared to barbell bench.',
      'Control the weight on the way down to maximize chest engagement.',
    ],
  },
  'incline-dumbbell-press': {
    description: 'Combines the upper chest emphasis of an incline with the range of motion benefits of dumbbells. Excellent for upper chest development and shoulder-friendly pressing.',
    instructions: [
      'Set the bench to 30-45 degrees. Sit back with dumbbells at shoulder level.',
      'Press the dumbbells up and slightly inward until arms are extended.',
      'Lower the dumbbells to the sides of your upper chest.',
      'Repeat for the desired number of reps.',
    ],
    tips: [
      'Squeeze your chest at the top of each rep.',
      'Keep your elbows at about a 45-degree angle to your torso.',
      'Use a controlled tempo, especially on the lowering phase.',
    ],
  },
  'dumbbell-fly': {
    description: 'An isolation exercise for the chest that emphasizes the stretch and contraction of the pectoral muscles. Performed with a wide arcing motion.',
    instructions: [
      'Lie on a flat bench holding dumbbells above your chest with a slight bend in your elbows.',
      'Lower the dumbbells out to your sides in a wide arc until you feel a stretch in your chest.',
      'Reverse the motion, squeezing your chest as you bring the dumbbells back together.',
    ],
    tips: [
      'Maintain a slight bend in your elbows throughout. Do not straighten your arms.',
      'Think of hugging a large tree to get the correct movement pattern.',
      'Use lighter weight than pressing exercises and focus on the stretch.',
    ],
  },
  'cable-fly': {
    description: 'A chest isolation exercise using cables that provides constant tension throughout the entire range of motion. Versatile for targeting different parts of the chest.',
    instructions: [
      'Set both cable pulleys to the desired height. Stand in the center and grab the handles.',
      'Step forward slightly and lean your torso forward. Start with arms wide.',
      'Bring the handles together in front of your chest with a slight elbow bend.',
      'Slowly return to the starting position, feeling the stretch in your chest.',
    ],
    tips: [
      'High pulleys target lower chest, low pulleys target upper chest.',
      'Focus on squeezing your chest at the peak contraction.',
      'Keep your core tight and avoid swaying your body.',
    ],
  },
  'dips-chest': {
    description: 'A compound bodyweight exercise that targets the lower chest, triceps, and front delts. Leaning forward shifts emphasis to the chest.',
    instructions: [
      'Grip the dip bars and lift yourself to the starting position with arms extended.',
      'Lean your torso forward about 30 degrees.',
      'Lower yourself until your upper arms are roughly parallel to the floor.',
      'Push yourself back up to the starting position.',
    ],
    tips: [
      'Lean forward to shift emphasis from triceps to chest.',
      'Use a wider grip if available for more chest activation.',
      'Add weight with a dip belt once bodyweight becomes easy.',
    ],
  },
  'machine-chest-press': {
    description: 'A machine-based chest pressing movement that provides a guided, stable pressing motion. Good for beginners or training to failure safely.',
    instructions: [
      'Adjust the seat so the handles are at chest height.',
      'Grip the handles and press forward until your arms are extended.',
      'Slowly return to the starting position with control.',
    ],
    tips: [
      'Keep your back flat against the pad.',
      'Focus on squeezing your chest rather than pushing with your arms.',
      'Great for high-rep burnout sets at the end of a chest workout.',
    ],
  },
  'incline-machine-chest-press': {
    description: 'A machine pressing movement at an incline angle targeting the upper chest. Provides stability for focused upper chest training.',
    instructions: [
      'Adjust the seat so the handles align with your upper chest.',
      'Grip the handles and press forward until your arms are extended.',
      'Lower the weight back with control.',
    ],
    tips: [
      'Push through your palms rather than gripping too tightly.',
      'Maintain contact between your upper back and the pad throughout.',
    ],
  },
  'flat-dumbbell-press': {
    description: 'A flat pressing movement with dumbbells that builds chest mass and strength. Allows each arm to work independently for balanced development.',
    instructions: [
      'Lie flat on a bench with dumbbells at chest level, palms forward.',
      'Press the dumbbells up until your arms are extended.',
      'Lower them back to chest level with control.',
    ],
    tips: [
      'Keep your feet planted firmly on the ground.',
      'Drive through your chest, not just your arms.',
      'Use a full range of motion for maximum chest activation.',
    ],
  },
  'incline-barbell-bench-press': {
    description: 'A barbell pressing movement on an incline bench that targets the upper chest and shoulders. Builds strength and size in the upper pectoral region.',
    instructions: [
      'Set the bench to 30-45 degrees. Lie back and grip the bar at shoulder width or slightly wider.',
      'Unrack the bar and lower it to your upper chest.',
      'Press the bar up to full lockout.',
    ],
    tips: [
      'Keep your shoulder blades retracted for stability.',
      'Avoid flaring your elbows excessively to protect your shoulders.',
    ],
  },
  'pec-deck': {
    description: 'A machine isolation exercise for the chest. Provides a consistent resistance curve and is excellent for achieving a strong pec contraction.',
    instructions: [
      'Adjust the seat height so the handles are at chest level.',
      'Place your forearms against the pads or grip the handles.',
      'Bring the pads together in front of your chest, squeezing your pecs.',
      'Slowly release back to the starting position.',
    ],
    tips: [
      'Focus on the squeeze at the peak contraction.',
      'Avoid using momentum; use slow, controlled reps.',
    ],
  },
  'deadlift': {
    description: 'A foundational compound lift that works the entire posterior chain including back, glutes, and hamstrings. One of the best exercises for overall strength.',
    instructions: [
      'Stand with feet hip-width apart, bar over mid-foot. Bend down and grip the bar.',
      'Set your back flat, chest up, and shoulders over or slightly in front of the bar.',
      'Drive through your feet and extend your hips and knees simultaneously.',
      'Stand tall at the top, then reverse the movement to lower the bar.',
    ],
    tips: [
      'Keep the bar close to your body throughout the entire lift.',
      'Brace your core hard before each rep.',
      'Do not round your lower back; maintain a neutral spine.',
      'Push the floor away rather than pulling the bar up.',
    ],
  },
  'barbell-row': {
    description: 'A compound back exercise that targets the lats, rhomboids, and rear delts. Builds thickness and width in the back.',
    instructions: [
      'Stand with feet shoulder-width apart, hinge at the hips to about 45 degrees.',
      'Grip the bar slightly wider than shoulder-width with an overhand grip.',
      'Pull the bar to your lower chest or upper abdomen.',
      'Lower the bar with control, fully extending your arms.',
    ],
    tips: [
      'Keep your torso angle consistent; do not stand up during the pull.',
      'Squeeze your shoulder blades together at the top.',
      'Avoid using momentum to swing the weight up.',
    ],
  },
  'dumbbell-row': {
    description: 'A unilateral back exercise that allows you to work each side independently. Excellent for building lat thickness and correcting muscle imbalances.',
    instructions: [
      'Place one knee and hand on a bench for support. Hold a dumbbell in the other hand.',
      'Let the dumbbell hang at arm\'s length with your back flat.',
      'Pull the dumbbell to your hip, driving your elbow past your torso.',
      'Lower the dumbbell with control and repeat.',
    ],
    tips: [
      'Pull toward your hip, not your shoulder, for maximum lat engagement.',
      'Keep your torso stable; avoid rotating your body.',
      'Use a full range of motion, stretching at the bottom.',
    ],
  },
  'lat-pulldown': {
    description: 'A cable exercise targeting the latissimus dorsi. Great for building a wide back and as a progression toward pull-ups.',
    instructions: [
      'Sit at the lat pulldown machine and adjust the thigh pad.',
      'Grip the bar wider than shoulder-width with an overhand grip.',
      'Pull the bar down to your upper chest, leading with your elbows.',
      'Slowly return the bar to the top with control.',
    ],
    tips: [
      'Lean back slightly and drive your elbows down and back.',
      'Avoid pulling behind your neck as it stresses the shoulders.',
      'Focus on feeling your lats stretch and contract.',
    ],
  },
  'seated-cable-row': {
    description: 'A cable rowing exercise that builds mid-back thickness. The seated position provides stability for focused back contraction.',
    instructions: [
      'Sit at the cable row station with feet on the platform and knees slightly bent.',
      'Grab the handle with both hands, arms extended.',
      'Pull the handle to your abdomen, squeezing your shoulder blades together.',
      'Slowly extend your arms back to the starting position.',
    ],
    tips: [
      'Keep your torso upright; avoid excessive leaning forward or back.',
      'Squeeze your back at the peak contraction for 1 second.',
      'Keep your elbows close to your body.',
    ],
  },
  'chest-supported-t-bar-row': {
    description: 'A rowing variation where your chest is supported, eliminating momentum. Isolates the back muscles more effectively than free-standing rows.',
    instructions: [
      'Lie face-down on the incline pad with your chest supported.',
      'Grip the handles and let the weight hang at arm\'s length.',
      'Pull the weight up toward your chest, squeezing your back.',
      'Lower with control.',
    ],
    tips: [
      'Keep your chest firmly against the pad.',
      'Focus on pulling with your back, not your arms.',
    ],
  },
  'pendlay-row': {
    description: 'A strict rowing variation where the bar starts from the floor each rep. Builds explosive pulling strength and back thickness.',
    instructions: [
      'Set up like a deadlift with the bar on the floor. Hinge forward until your back is nearly parallel to the floor.',
      'Pull the bar explosively to your lower chest.',
      'Lower the bar back to the floor completely before the next rep.',
    ],
    tips: [
      'Reset on the floor between each rep for strict form.',
      'Keep your back flat and parallel to the ground.',
      'This is a more explosive movement than a standard barbell row.',
    ],
  },
  'cable-row': {
    description: 'A versatile cable rowing exercise for the mid-back. Constant cable tension provides smooth resistance throughout the movement.',
    instructions: [
      'Set the cable to a low or mid position. Grip the handle.',
      'Pull the handle toward your torso, squeezing your back.',
      'Return to the start position with control.',
    ],
    tips: [
      'Experiment with different handle attachments for variety.',
      'Keep your core braced and avoid rotating.',
    ],
  },
  'pull-up': {
    description: 'A bodyweight compound exercise that builds lat width and upper body pulling strength. One of the best exercises for back development.',
    instructions: [
      'Grip the bar with an overhand grip, slightly wider than shoulder-width.',
      'Hang with arms fully extended.',
      'Pull yourself up until your chin clears the bar.',
      'Lower yourself with control to full extension.',
    ],
    tips: [
      'Initiate the pull by depressing your shoulder blades.',
      'Avoid swinging or kipping unless specifically training that variation.',
      'If you cannot do full pull-ups, use bands or a machine for assistance.',
    ],
  },
  'chin-up': {
    description: 'Similar to the pull-up but with an underhand grip, placing more emphasis on the biceps while still heavily targeting the lats.',
    instructions: [
      'Grip the bar with an underhand (supinated) grip, about shoulder-width.',
      'Hang with arms fully extended.',
      'Pull yourself up until your chin is over the bar.',
      'Lower yourself with control.',
    ],
    tips: [
      'Keep your core tight to prevent swinging.',
      'Focus on pulling your elbows down and behind you.',
      'The underhand grip makes this generally easier than pull-ups.',
    ],
  },
  'overhead-press': {
    description: 'A standing compound pressing movement targeting the shoulders, triceps, and upper chest. Builds overhead strength and shoulder mass.',
    instructions: [
      'Stand with feet shoulder-width apart. Grip the bar at shoulder width, resting it on your front delts.',
      'Brace your core and press the bar overhead.',
      'Lock out your arms at the top with the bar over your mid-foot.',
      'Lower the bar back to your shoulders with control.',
    ],
    tips: [
      'Squeeze your glutes and brace your abs to protect your lower back.',
      'Move your head back slightly as the bar passes your face, then push it forward under the bar.',
      'Avoid excessive back arch; this is a shoulder press, not an incline bench.',
    ],
  },
  'dumbbell-shoulder-press': {
    description: 'A seated or standing pressing movement using dumbbells that targets all three heads of the deltoid. Allows a natural range of motion.',
    instructions: [
      'Sit on a bench with back support. Hold dumbbells at shoulder height with palms forward.',
      'Press the dumbbells overhead until your arms are fully extended.',
      'Lower the dumbbells back to shoulder height.',
    ],
    tips: [
      'Keep your back against the bench if seated.',
      'Press the dumbbells slightly inward at the top.',
      'Control the lowering phase; do not let the weights drop.',
    ],
  },
  'arnold-press': {
    description: 'A dumbbell shoulder press variation that includes rotation, targeting all three deltoid heads more evenly. Named after Arnold Schwarzenegger.',
    instructions: [
      'Start with dumbbells at chin level, palms facing you.',
      'As you press up, rotate your palms to face forward.',
      'Fully extend your arms overhead.',
      'Reverse the rotation as you lower back to the starting position.',
    ],
    tips: [
      'The rotation should be smooth and continuous throughout the press.',
      'Use a lighter weight than standard shoulder press due to the added rotation.',
    ],
  },
  'lateral-raise': {
    description: 'An isolation exercise that targets the side (lateral) deltoids. Essential for building wider-looking shoulders.',
    instructions: [
      'Stand with dumbbells at your sides, slight bend in your elbows.',
      'Raise the dumbbells out to your sides until your arms are parallel to the floor.',
      'Pause briefly at the top.',
      'Lower the dumbbells back down with control.',
    ],
    tips: [
      'Lead with your elbows, not your wrists.',
      'Avoid shrugging your traps; keep your shoulders down.',
      'A slight forward lean can help isolate the side delt.',
    ],
  },
  'front-raise': {
    description: 'An isolation exercise targeting the front (anterior) deltoid. Performed by raising weight in front of the body.',
    instructions: [
      'Stand holding dumbbells in front of your thighs.',
      'Raise one or both dumbbells in front of you to shoulder height.',
      'Lower with control.',
    ],
    tips: [
      'Keep a slight bend in your elbows.',
      'Avoid swinging the weight. Use strict form.',
      'Front delts get a lot of work from pressing, so moderate volume is sufficient.',
    ],
  },
  'reverse-fly': {
    description: 'An isolation exercise targeting the rear deltoids and upper back. Can be performed bent over or on an incline bench.',
    instructions: [
      'Bend over at the waist or lie face-down on an incline bench.',
      'Hold dumbbells hanging below you with a slight elbow bend.',
      'Raise the dumbbells out to your sides, squeezing your rear delts.',
      'Lower with control.',
    ],
    tips: [
      'Think about pulling your elbows up and back.',
      'Use lighter weight and focus on the contraction.',
      'Keep your torso stable throughout the movement.',
    ],
  },
  'shrugs': {
    description: 'An isolation exercise targeting the upper trapezius muscles. Builds the muscles between the neck and shoulders.',
    instructions: [
      'Stand holding dumbbells or a barbell at your sides.',
      'Shrug your shoulders straight up toward your ears.',
      'Hold the top position briefly.',
      'Lower your shoulders back down with control.',
    ],
    tips: [
      'Do not roll your shoulders. Straight up and down is most effective.',
      'Hold the top position for 1-2 seconds for maximum contraction.',
      'Use straps if grip limits the weight you can use.',
    ],
  },
  'cable-lateral-raise': {
    description: 'A lateral raise performed with a cable, providing constant tension throughout the movement. Better resistance curve than dumbbells.',
    instructions: [
      'Set the cable to the lowest position. Stand sideways to the machine.',
      'Grip the handle with the far hand across your body.',
      'Raise your arm out to the side until parallel to the floor.',
      'Lower with control.',
    ],
    tips: [
      'The cable provides tension at the bottom, unlike dumbbells.',
      'Lean slightly away from the machine for a greater stretch.',
    ],
  },
  'machine-lateral-raise': {
    description: 'A machine-based lateral raise that provides a guided movement path for isolating the side deltoids. Good for controlled, high-rep work.',
    instructions: [
      'Adjust the seat and pads. Sit with your arms against the pads.',
      'Push the pads out to the side until your arms are roughly parallel to the floor.',
      'Lower with control.',
    ],
    tips: [
      'Focus on pushing with your elbows, not your hands.',
      'Use a smooth, controlled tempo.',
    ],
  },
  'dumbbell-lateral-raise': {
    description: 'The classic side delt isolation exercise using dumbbells. Fundamental for shoulder width and capping.',
    instructions: [
      'Stand with dumbbells at your sides.',
      'Raise the dumbbells out to the side to shoulder height.',
      'Pause briefly and lower with control.',
    ],
    tips: [
      'Pour the dumbbells slightly at the top as if pouring water from a pitcher.',
      'Avoid using momentum to swing the weight.',
    ],
  },
  'rear-delt-raise': {
    description: 'An isolation exercise for the posterior deltoid. Can be performed bent over or seated. Important for shoulder health and balanced development.',
    instructions: [
      'Bend over at the waist or sit and lean forward.',
      'Hold dumbbells below your chest with arms slightly bent.',
      'Raise the dumbbells out to your sides, leading with your elbows.',
      'Lower with control.',
    ],
    tips: [
      'Keep your torso angle fixed throughout the movement.',
      'Focus on the rear delt squeeze rather than moving heavy weight.',
    ],
  },
  'reverse-pec-deck': {
    description: 'A machine exercise targeting the rear delts and upper back. The pec deck machine is used in reverse to perform a fly motion for the posterior shoulder.',
    instructions: [
      'Face the pec deck machine and adjust the handles to the rear position.',
      'Grip the handles with arms extended in front of you.',
      'Open your arms out wide, squeezing your rear delts and upper back.',
      'Return to the start with control.',
    ],
    tips: [
      'Keep a slight bend in your elbows.',
      'Do not let the weight slam back; control the negative.',
    ],
  },
  'face-pull': {
    description: 'A cable exercise targeting the rear delts, rhomboids, and external rotators. Excellent for shoulder health and posture.',
    instructions: [
      'Set the cable to face height with a rope attachment.',
      'Pull the rope toward your face, separating the ends as you pull.',
      'Squeeze your rear delts and upper back at the end position.',
      'Return to the start with control.',
    ],
    tips: [
      'Pull to your forehead or ears, not your chest.',
      'Externally rotate at the end so your knuckles point to the ceiling.',
      'Use moderate weight and high reps for best results.',
    ],
  },
  'machine-shoulder-press': {
    description: 'A machine-based overhead pressing movement. Provides stability and a guided path, making it safe for heavy shoulder training.',
    instructions: [
      'Adjust the seat so the handles are at shoulder height.',
      'Grip the handles and press overhead.',
      'Lower the weight back to shoulder height with control.',
    ],
    tips: [
      'Keep your back against the pad.',
      'Avoid locking out aggressively at the top.',
    ],
  },
  'barbell-curl': {
    description: 'A fundamental biceps exercise using a barbell. Allows heavy loading for maximum bicep strength and size development.',
    instructions: [
      'Stand holding a barbell with an underhand grip at shoulder width.',
      'Curl the bar up toward your shoulders, keeping elbows at your sides.',
      'Squeeze your biceps at the top.',
      'Lower the bar with control.',
    ],
    tips: [
      'Keep your elbows pinned to your sides; do not let them drift forward.',
      'Avoid swinging your body to generate momentum.',
      'Use a full range of motion for best results.',
    ],
  },
  'dumbbell-curl': {
    description: 'A biceps isolation exercise using dumbbells. Allows each arm to work independently and can be performed with supination for extra bicep activation.',
    instructions: [
      'Stand with dumbbells at your sides, palms facing inward.',
      'Curl the dumbbells up, rotating your palms to face up as you lift.',
      'Squeeze at the top and lower with control.',
    ],
    tips: [
      'Supinate (turn palms up) as you curl for full bicep activation.',
      'Alternate arms or curl both simultaneously.',
    ],
  },
  'hammer-curl': {
    description: 'A biceps exercise with a neutral grip that targets the brachialis and brachioradialis in addition to the biceps. Builds arm thickness.',
    instructions: [
      'Stand with dumbbells at your sides, palms facing each other (neutral grip).',
      'Curl the dumbbells up while maintaining the neutral grip.',
      'Squeeze at the top and lower with control.',
    ],
    tips: [
      'The neutral grip shifts emphasis to the brachialis for arm thickness.',
      'Keep your elbows fixed at your sides.',
    ],
  },
  'preacher-curl': {
    description: 'A biceps exercise performed on a preacher bench that eliminates momentum and strictly isolates the biceps. Emphasizes the lower portion of the bicep.',
    instructions: [
      'Sit at a preacher bench with your upper arms resting on the pad.',
      'Grip the bar or dumbbells with an underhand grip.',
      'Curl the weight up, keeping your upper arms on the pad.',
      'Lower with control, fully extending at the bottom.',
    ],
    tips: [
      'Do not lift your elbows off the pad during the curl.',
      'Avoid going too heavy; this is a strict isolation movement.',
      'Extend fully at the bottom for a complete stretch.',
    ],
  },
  'tricep-pushdown': {
    description: 'A cable isolation exercise for the triceps. One of the most popular exercises for building the lateral and medial heads of the triceps.',
    instructions: [
      'Stand at a cable machine with a bar or rope attachment at head height.',
      'Grip the attachment and tuck your elbows to your sides.',
      'Push the weight down until your arms are fully extended.',
      'Slowly return to the starting position.',
    ],
    tips: [
      'Keep your elbows pinned to your sides throughout.',
      'Squeeze the triceps at full extension.',
      'Avoid leaning over the weight excessively.',
    ],
  },
  'skull-crushers': {
    description: 'A triceps isolation exercise performed lying down. Targets the long head of the triceps effectively and builds arm mass.',
    instructions: [
      'Lie on a flat bench holding a barbell or EZ bar above your chest with arms extended.',
      'Bend your elbows to lower the weight toward your forehead.',
      'Extend your arms to press the weight back up.',
    ],
    tips: [
      'Keep your upper arms stationary; only your forearms should move.',
      'Lowering the bar slightly behind your head increases long head involvement.',
      'Use an EZ bar to reduce wrist strain.',
    ],
  },
  'close-grip-bench': {
    description: 'A bench press variation with a narrower grip that shifts emphasis from the chest to the triceps. Also works the inner chest.',
    instructions: [
      'Lie on a flat bench and grip the bar with hands about shoulder-width apart.',
      'Unrack the bar and lower it to your lower chest.',
      'Press the bar back up, focusing on tricep engagement.',
    ],
    tips: [
      'Keep your elbows closer to your body than a standard bench press.',
      'Do not grip too narrow; shoulder-width is sufficient to target triceps.',
    ],
  },
  'ez-bar-biceps-curl': {
    description: 'A biceps curl using an EZ bar, which reduces wrist strain compared to a straight bar. Effectively targets the biceps.',
    instructions: [
      'Stand holding an EZ bar with an underhand grip on the angled portions.',
      'Curl the bar up toward your shoulders.',
      'Squeeze at the top and lower with control.',
    ],
    tips: [
      'The angled grip is easier on the wrists and elbows.',
      'Keep your elbows stationary at your sides.',
    ],
  },
  'ez-bar-curl': {
    description: 'A biceps curl performed with an EZ curl bar. The cambered bar allows for a more natural wrist position during the curl.',
    instructions: [
      'Grip the EZ bar on the inner or outer angles.',
      'Curl the bar up, keeping your elbows at your sides.',
      'Lower with control.',
    ],
    tips: [
      'Inner grip hits the outer bicep head, outer grip hits the inner head.',
      'Avoid rocking your body to generate momentum.',
    ],
  },
  'standing-barbell-curl': {
    description: 'The classic standing bicep curl with a straight barbell. A staple exercise for bicep mass and strength.',
    instructions: [
      'Stand with a barbell held at arm\'s length, underhand grip.',
      'Curl the bar up to shoulder height.',
      'Squeeze and lower with control.',
    ],
    tips: [
      'Stand tall and avoid leaning back.',
      'Use a controlled tempo for maximum muscle tension.',
    ],
  },
  'dumbbell-biceps-curl': {
    description: 'A standard dumbbell curl for building bicep size and strength. Can be performed standing or seated.',
    instructions: [
      'Hold dumbbells at arm\'s length with palms forward.',
      'Curl both dumbbells up to shoulder height.',
      'Lower with control.',
    ],
    tips: [
      'Keep your wrists straight throughout.',
      'Avoid swinging; use strict form.',
    ],
  },
  'incline-dumbbell-curl': {
    description: 'A biceps curl performed on an incline bench that places the biceps in a stretched position. Emphasizes the long head of the biceps.',
    instructions: [
      'Set a bench to 45 degrees and sit back with dumbbells hanging at your sides.',
      'Curl the dumbbells up while keeping your upper arms perpendicular to the floor.',
      'Lower with control, feeling the stretch at the bottom.',
    ],
    tips: [
      'Do not let your elbows come forward during the curl.',
      'The stretch at the bottom is the key benefit of this exercise.',
      'Use lighter weight than standing curls.',
    ],
  },
  'cable-curl': {
    description: 'A biceps curl using a cable machine that provides constant tension throughout the entire range of motion.',
    instructions: [
      'Set the cable to the lowest position with a straight or EZ bar attachment.',
      'Grip the bar and curl up, keeping elbows at your sides.',
      'Lower with control.',
    ],
    tips: [
      'The constant tension makes this excellent for mind-muscle connection.',
      'Try different attachments (rope, bar, single handle) for variety.',
    ],
  },
  'ez-bar-skullcrusher': {
    description: 'A triceps isolation exercise using an EZ bar. The angled grip reduces wrist and elbow strain compared to a straight bar.',
    instructions: [
      'Lie on a bench holding an EZ bar above your chest.',
      'Lower the bar by bending at the elbows, bringing it toward your forehead.',
      'Extend your arms to press the weight back up.',
    ],
    tips: [
      'Keep your upper arms still; only your forearms should move.',
      'The EZ bar is easier on the wrists than a straight bar.',
    ],
  },
  'dumbbell-skullcrusher': {
    description: 'A skull crusher variation using dumbbells for independent arm work. Each arm works individually to correct imbalances.',
    instructions: [
      'Lie on a bench holding dumbbells above your chest, palms facing each other.',
      'Lower the dumbbells by bending at the elbows toward your temples.',
      'Extend your arms back to the starting position.',
    ],
    tips: [
      'Keep your upper arms stationary.',
      'Use a neutral grip (palms facing each other) for wrist comfort.',
    ],
  },
  'overhead-triceps-extension': {
    description: 'A triceps exercise that stretches the long head of the triceps overhead. Can be performed with a dumbbell, cable, or EZ bar.',
    instructions: [
      'Hold a dumbbell or cable attachment overhead with arms extended.',
      'Lower the weight behind your head by bending at the elbows.',
      'Extend your arms back to the overhead position.',
    ],
    tips: [
      'Keep your elbows close to your head and pointing forward.',
      'The overhead position maximally stretches the long head.',
      'Brace your core to avoid arching your back.',
    ],
  },
  'barbell-squat': {
    description: 'The king of lower body exercises. A compound movement that targets quads, glutes, and hamstrings while developing overall strength.',
    instructions: [
      'Position the bar on your upper traps. Step back and stand with feet shoulder-width apart.',
      'Brace your core and begin the descent by bending at the hips and knees.',
      'Squat down until your thighs are at least parallel to the floor.',
      'Drive through your feet to stand back up.',
    ],
    tips: [
      'Keep your chest up and maintain a neutral spine.',
      'Push your knees out in line with your toes.',
      'Brace your core as if you are about to be punched in the stomach.',
      'Go to at least parallel depth for full quad and glute activation.',
    ],
  },
  'front-squat': {
    description: 'A squat variation with the bar held on the front of the shoulders. Places greater emphasis on the quads and requires more core stability.',
    instructions: [
      'Position the bar on your front delts with a clean grip or cross-arm grip.',
      'Keep your elbows high throughout the movement.',
      'Squat down to at least parallel.',
      'Drive up through your legs.',
    ],
    tips: [
      'Keep your elbows high; if they drop, the bar will roll forward.',
      'Front squats require more ankle mobility than back squats.',
      'Use a more upright torso than back squats.',
    ],
  },
  'leg-press': {
    description: 'A machine compound exercise for the quads, glutes, and hamstrings. Allows heavy loading without spinal compression.',
    instructions: [
      'Sit in the leg press machine with feet shoulder-width apart on the platform.',
      'Release the safety handles and lower the platform by bending your knees.',
      'Lower until your knees are at about 90 degrees.',
      'Press the platform back up without locking your knees.',
    ],
    tips: [
      'Higher foot placement targets glutes and hamstrings more.',
      'Lower foot placement increases quad emphasis.',
      'Never lock your knees at the top; keep a slight bend.',
    ],
  },
  'leg-extension': {
    description: 'An isolation exercise targeting the quadriceps. Performed on a machine, it extends the knee against resistance.',
    instructions: [
      'Sit on the leg extension machine with the pad on your lower shins.',
      'Extend your legs until they are straight.',
      'Squeeze your quads at the top.',
      'Lower the weight with control.',
    ],
    tips: [
      'Hold the contraction at the top for 1-2 seconds.',
      'Avoid using momentum; use a controlled tempo.',
      'Adjust the backrest so your knees align with the machine pivot.',
    ],
  },
  'leg-curl': {
    description: 'An isolation exercise for the hamstrings. Performed on a machine by curling the lower legs toward the glutes.',
    instructions: [
      'Lie face-down or sit in the leg curl machine with the pad behind your ankles.',
      'Curl your legs up toward your glutes.',
      'Squeeze your hamstrings at the top.',
      'Lower with control.',
    ],
    tips: [
      'Avoid lifting your hips off the pad when lying.',
      'Focus on the mind-muscle connection with your hamstrings.',
    ],
  },
  'romanian-deadlift': {
    description: 'A hip hinge movement that targets the hamstrings and glutes. Differs from a conventional deadlift by keeping the legs relatively straight.',
    instructions: [
      'Stand holding a barbell at hip height with an overhand grip.',
      'Hinge at the hips, pushing them back while keeping a slight knee bend.',
      'Lower the bar along your thighs until you feel a stretch in your hamstrings.',
      'Drive your hips forward to return to standing.',
    ],
    tips: [
      'Keep the bar close to your body at all times.',
      'Push your hips back, not down. This is a hip hinge, not a squat.',
      'Keep your back flat throughout; do not round your spine.',
    ],
  },
  'lunges': {
    description: 'A unilateral leg exercise that builds quads, glutes, and balance. Can be performed in place, walking, or in reverse.',
    instructions: [
      'Stand with feet together, holding dumbbells at your sides.',
      'Step forward and lower your back knee toward the ground.',
      'Push off your front foot to return to standing.',
      'Alternate legs.',
    ],
    tips: [
      'Keep your front knee tracking over your toes.',
      'Take a long enough step that your front shin stays vertical.',
      'Keep your torso upright throughout.',
    ],
  },
  'bulgarian-split-squat': {
    description: 'A single-leg squat variation with the rear foot elevated on a bench. Excellent for quad and glute development with less spinal loading.',
    instructions: [
      'Stand in front of a bench. Place one foot behind you on the bench.',
      'Lower your body by bending your front knee until your thigh is parallel to the floor.',
      'Push through your front foot to return to the top.',
    ],
    tips: [
      'Lean slightly forward for more glute activation, stay upright for more quad.',
      'Keep your front knee tracking over your toes.',
      'Start with bodyweight to master balance before adding load.',
    ],
  },
  'hip-thrust': {
    description: 'The most effective exercise for glute activation and development. Performed by driving the hips upward against resistance.',
    instructions: [
      'Sit on the floor with your upper back against a bench, knees bent, feet flat.',
      'Place a barbell across your hips (use a pad for comfort).',
      'Drive your hips up until your thighs are parallel to the floor.',
      'Squeeze your glutes at the top and lower with control.',
    ],
    tips: [
      'Push through your heels for maximum glute activation.',
      'Do not hyperextend at the top; stop when your body forms a straight line.',
      'Keep your chin tucked to maintain neutral spine position.',
    ],
  },
  'calf-raise': {
    description: 'An isolation exercise for the calf muscles (gastrocnemius and soleus). Can be performed standing or seated with various equipment.',
    instructions: [
      'Stand on a raised surface with the balls of your feet on the edge.',
      'Lower your heels below the platform for a full stretch.',
      'Rise up onto your toes as high as possible.',
      'Hold briefly at the top and lower with control.',
    ],
    tips: [
      'Use a full range of motion for maximum calf development.',
      'Pause at the top for a stronger contraction.',
      'Perform both standing (gastrocnemius) and seated (soleus) variations.',
    ],
  },
  'barbell-back-squat': {
    description: 'The standard back squat with a barbell positioned on the upper back. Fundamental movement for lower body strength and size.',
    instructions: [
      'Place the bar on your upper traps. Step back and set your feet shoulder-width.',
      'Brace your core and squat down to at least parallel.',
      'Drive through your feet to stand up.',
    ],
    tips: [
      'Keep your weight balanced over the middle of your foot.',
      'Brace your core before each rep.',
      'Push your knees out over your toes.',
    ],
  },
  'barbell-front-squat': {
    description: 'A front-loaded squat that targets the quads more directly. Requires and develops core strength and upper back mobility.',
    instructions: [
      'Rest the bar on your front delts with elbows high.',
      'Squat down while keeping your torso as upright as possible.',
      'Drive back up to standing.',
    ],
    tips: [
      'If wrist mobility is an issue, use a cross-arm grip.',
      'Maintaining high elbows is critical to keep the bar in position.',
    ],
  },
  'dumbbell-lunge': {
    description: 'A lunge variation using dumbbells for resistance. Builds leg strength, balance, and stability unilaterally.',
    instructions: [
      'Stand holding dumbbells at your sides.',
      'Step forward into a lunge, lowering your back knee toward the floor.',
      'Push off your front foot to return to the starting position.',
    ],
    tips: [
      'Keep your torso upright throughout.',
      'Control the descent; do not crash your knee into the floor.',
    ],
  },
  'walking-lunge': {
    description: 'A dynamic lunge variation performed while walking forward. Builds functional leg strength and cardiovascular endurance.',
    instructions: [
      'Hold dumbbells at your sides or a barbell on your back.',
      'Step forward into a lunge.',
      'Push off your front foot and step the back foot forward into the next lunge.',
      'Continue walking forward.',
    ],
    tips: [
      'Keep your steps long enough to maintain proper knee alignment.',
      'Stay tall and avoid leaning forward.',
    ],
  },
  'barbell-romanian-deadlift': {
    description: 'A barbell hip hinge movement focusing on the hamstrings and glutes. The barbell allows for heavier loading than dumbbells.',
    instructions: [
      'Stand with barbell at hip height, overhand grip.',
      'Hinge at the hips, lowering the bar along your thighs.',
      'Go until you feel a deep hamstring stretch.',
      'Drive your hips forward to stand up.',
    ],
    tips: [
      'Keep the bar in contact with your thighs.',
      'Maintain a flat back throughout.',
    ],
  },
  'dumbbell-romanian-deadlift': {
    description: 'A dumbbell variation of the Romanian deadlift. Allows for a neutral grip and slight variation in the movement path.',
    instructions: [
      'Stand holding dumbbells in front of your thighs.',
      'Hinge at the hips, lowering the dumbbells along your legs.',
      'Lower until you feel a hamstring stretch.',
      'Stand back up by driving your hips forward.',
    ],
    tips: [
      'Keep the dumbbells close to your body.',
      'Push your hips back, do not squat down.',
    ],
  },
  'seated-leg-curl': {
    description: 'A hamstring isolation exercise performed seated. The seated position pre-stretches the hamstrings for greater activation.',
    instructions: [
      'Sit in the machine with the pad above your ankles and thigh pad securing your legs.',
      'Curl your legs down and back, squeezing your hamstrings.',
      'Return to the starting position with control.',
    ],
    tips: [
      'Lean forward slightly for a greater hamstring stretch.',
      'Use a slow eccentric (lowering) for maximum benefit.',
    ],
  },
  'lying-leg-curl': {
    description: 'A hamstring isolation exercise performed lying face down. Directly targets the hamstrings through knee flexion.',
    instructions: [
      'Lie face-down on the machine with the pad behind your ankles.',
      'Curl your legs up toward your glutes.',
      'Squeeze at the top and lower with control.',
    ],
    tips: [
      'Keep your hips pressed into the pad.',
      'Avoid jerking the weight; use a smooth motion.',
    ],
  },
  'nordic-ham-curl': {
    description: 'An advanced bodyweight exercise for the hamstrings. Builds eccentric hamstring strength and helps prevent hamstring injuries.',
    instructions: [
      'Kneel on a pad with your ankles secured under something sturdy.',
      'Slowly lower your torso toward the ground, resisting with your hamstrings.',
      'Lower as far as you can control, then push off the floor or curl back up.',
    ],
    tips: [
      'Focus on the slow lowering (eccentric) phase.',
      'It is normal to only control a partial range at first.',
      'This is an advanced exercise; build up gradually.',
    ],
  },
  'glute-ham-raise': {
    description: 'A posterior chain exercise performed on a GHD machine. Targets the glutes, hamstrings, and lower back.',
    instructions: [
      'Set up on the GHD machine with your feet secured and thighs against the pad.',
      'Start with your torso perpendicular to the floor.',
      'Lower your torso by extending at the knee while keeping your hips extended.',
      'Curl yourself back up using your hamstrings.',
    ],
    tips: [
      'Drive with your hamstrings, not your lower back.',
      'This is very challenging; use assistance if needed at first.',
    ],
  },
  'hack-squat': {
    description: 'A machine squat that provides back support while targeting the quads. The angled sled allows heavy loading with reduced spinal stress.',
    instructions: [
      'Position yourself on the hack squat machine with your back against the pad.',
      'Place your feet shoulder-width apart on the platform.',
      'Lower the sled by bending your knees to at least 90 degrees.',
      'Press back up through your feet.',
    ],
    tips: [
      'Lower foot placement increases quad emphasis.',
      'Keep your back flat against the pad throughout.',
    ],
  },
  'goblet-squat': {
    description: 'A squat variation holding a dumbbell or kettlebell at chest height. Excellent for beginners and for building squat depth.',
    instructions: [
      'Hold a dumbbell or kettlebell at chest height with both hands.',
      'Stand with feet slightly wider than shoulder-width.',
      'Squat down, keeping the weight at your chest.',
      'Drive back up to standing.',
    ],
    tips: [
      'The front load naturally keeps your torso upright.',
      'Great for learning proper squat mechanics.',
      'Go as deep as your mobility allows.',
    ],
  },
  'standing-calf-raise': {
    description: 'A standing calf raise that targets the gastrocnemius (outer calf muscle). Performed on a machine or on a raised surface.',
    instructions: [
      'Stand on the calf raise machine with the pads on your shoulders.',
      'Lower your heels for a full stretch.',
      'Rise up onto your toes as high as possible.',
      'Pause at the top and lower with control.',
    ],
    tips: [
      'Straight legs target the gastrocnemius more.',
      'Use a 2-second pause at the top and bottom.',
    ],
  },
  'seated-calf-raise': {
    description: 'A calf raise performed seated that primarily targets the soleus muscle underneath the gastrocnemius. Important for complete calf development.',
    instructions: [
      'Sit in the seated calf raise machine with the pad on your lower thighs.',
      'Lower your heels for a full stretch.',
      'Press up onto your toes.',
      'Lower with control.',
    ],
    tips: [
      'The bent knee position isolates the soleus.',
      'Combine with standing calf raises for complete calf development.',
    ],
  },
  'leg-press-calf-raise': {
    description: 'A calf raise performed on the leg press machine. Allows heavy loading of the calves in a comfortable position.',
    instructions: [
      'Sit in the leg press machine and place just the balls of your feet on the bottom of the platform.',
      'Press the platform up and extend your ankles.',
      'Lower your toes back toward you for a stretch.',
    ],
    tips: [
      'Use a controlled range of motion; do not let the sled slip.',
      'Keep the safety catches engaged.',
    ],
  },
  'back-extension': {
    description: 'An exercise targeting the lower back, glutes, and hamstrings. Performed on a hyperextension bench.',
    instructions: [
      'Position yourself on the back extension bench with your hips on the pad.',
      'Cross your arms over your chest or behind your head.',
      'Lower your torso toward the floor.',
      'Raise your torso until your body forms a straight line.',
    ],
    tips: [
      'Do not hyperextend past a straight line.',
      'Squeeze your glutes at the top.',
      'Add weight by holding a plate to your chest for progression.',
    ],
  },
  'good-morning': {
    description: 'A hip hinge exercise with the barbell on your back. Targets the hamstrings, glutes, and lower back. Similar to an RDL but with the bar on your back.',
    instructions: [
      'Place a barbell on your upper back as you would for a squat.',
      'With a slight knee bend, hinge at the hips and lower your torso.',
      'Go until you feel a hamstring stretch.',
      'Drive your hips forward to stand up.',
    ],
    tips: [
      'Keep your back flat throughout. Do not round your spine.',
      'Start with light weight to learn the movement pattern.',
      'This is an advanced exercise; master the RDL first.',
    ],
  },
  'crunches': {
    description: 'A basic abdominal exercise that targets the rectus abdominis through spinal flexion. A foundational core exercise.',
    instructions: [
      'Lie on your back with knees bent and feet flat.',
      'Place your hands behind your head or across your chest.',
      'Curl your upper body toward your knees, lifting your shoulder blades off the floor.',
      'Lower back down with control.',
    ],
    tips: [
      'Focus on curling your ribcage toward your pelvis.',
      'Do not pull on your neck with your hands.',
      'Exhale as you crunch up.',
    ],
  },
  'plank': {
    description: 'An isometric core exercise that builds endurance in the abs, obliques, and deep stabilizers. Performed by holding a rigid body position.',
    instructions: [
      'Get into a push-up position but rest on your forearms.',
      'Keep your body in a straight line from head to heels.',
      'Brace your core and hold the position.',
    ],
    tips: [
      'Do not let your hips sag or pike up.',
      'Squeeze your glutes and brace your abs.',
      'Focus on quality holds rather than just duration.',
    ],
  },
  'hanging-leg-raise': {
    description: 'An advanced ab exercise performed hanging from a pull-up bar. Targets the lower abs and hip flexors.',
    instructions: [
      'Hang from a pull-up bar with arms fully extended.',
      'Raise your legs up in front of you to at least parallel.',
      'Lower with control, avoiding swinging.',
    ],
    tips: [
      'Bend your knees to make it easier; straighten them for more difficulty.',
      'Posteriorly tilt your pelvis at the top for maximum ab engagement.',
      'Avoid swinging; use a controlled tempo.',
    ],
  },
  'russian-twist': {
    description: 'A rotational core exercise targeting the obliques. Performed by twisting the torso while in a seated position.',
    instructions: [
      'Sit on the floor with knees bent, lean back slightly.',
      'Hold a weight or medicine ball at chest level.',
      'Rotate your torso to one side, then the other.',
    ],
    tips: [
      'Rotate through your torso, not just your arms.',
      'Keep your chest up and back straight.',
      'Lift your feet off the floor for added difficulty.',
    ],
  },
  'cable-crunch': {
    description: 'An abdominal exercise using a cable machine that allows progressive overloading of the abs. Performed kneeling with a rope attachment.',
    instructions: [
      'Kneel in front of a cable machine with a rope attachment at the top.',
      'Hold the rope behind your head.',
      'Crunch down by rounding your spine, bringing your elbows toward your knees.',
      'Return to the starting position with control.',
    ],
    tips: [
      'Focus on flexing your spine, not just hinging at the hips.',
      'The movement should come from your abs, not your arms.',
    ],
  },
  'decline-sit-up': {
    description: 'An abdominal exercise performed on a decline bench that increases the difficulty of a standard sit-up through a greater range of motion.',
    instructions: [
      'Secure your feet at the top of a decline bench.',
      'Lie back and cross your arms over your chest.',
      'Sit up by curling your torso toward your knees.',
      'Lower back down with control.',
    ],
    tips: [
      'Control the lowering phase; do not just drop back.',
      'Avoid pulling on your neck if hands are behind your head.',
    ],
  },
  'plate-weighted-decline-sit-up': {
    description: 'A weighted decline sit-up holding a plate for added resistance. An effective way to progressively overload the abs.',
    instructions: [
      'Secure your feet on the decline bench and hold a weight plate against your chest.',
      'Lower yourself back and then sit up with control.',
    ],
    tips: [
      'Hold the plate close to your chest, not extended.',
      'Focus on controlled movement throughout.',
    ],
  },
  'bayesian-cable-curl': {
    description: 'A cable curl performed with the cable set behind you, placing the biceps under maximum stretch. Excellent for bicep long head development.',
    instructions: [
      'Set a cable at the lowest position. Stand facing away from the machine.',
      'Hold the handle with one arm behind your body.',
      'Curl the handle forward and up, keeping your elbow behind your torso.',
      'Lower with control.',
    ],
    tips: [
      'The stretched position at the bottom is the key benefit.',
      'Keep your elbow pinned behind you throughout.',
    ],
  },
  'roman-chair-leg-raise': {
    description: 'A lower ab exercise performed on a roman chair or captain\'s chair. Effective for targeting the lower portion of the rectus abdominis.',
    instructions: [
      'Support yourself on the roman chair with your back against the pad.',
      'Let your legs hang straight down.',
      'Raise your legs up to at least parallel.',
      'Lower with control.',
    ],
    tips: [
      'Bend your knees for an easier variation.',
      'Avoid swinging; use controlled movements.',
    ],
  },
  'bent-knee-leg-raise': {
    description: 'A lower ab exercise performed lying on the floor or hanging. Bending the knees reduces difficulty compared to straight-leg raises.',
    instructions: [
      'Lie on your back with hands at your sides or under your hips.',
      'Raise your bent knees toward your chest.',
      'Lower your legs back down without touching the floor.',
    ],
    tips: [
      'Press your lower back into the floor throughout.',
      'Control the lowering phase for maximum ab engagement.',
    ],
  },
  'cable-hip-abduction': {
    description: 'An isolation exercise for the hip abductors (outer glutes). Performed with a cable attached to the ankle.',
    instructions: [
      'Attach an ankle cuff to a low cable. Stand sideways to the machine.',
      'Lift your outside leg away from the machine against the resistance.',
      'Return to the starting position with control.',
    ],
    tips: [
      'Keep your torso upright; avoid leaning.',
      'Use a controlled tempo for maximum glute activation.',
    ],
  },
  'machine-hip-abduction': {
    description: 'A machine exercise targeting the hip abductors and outer glutes. Performed by pushing the legs apart against resistance.',
    instructions: [
      'Sit in the hip abduction machine with your legs against the pads.',
      'Push your legs apart against the resistance.',
      'Slowly return to the starting position.',
    ],
    tips: [
      'Squeeze your glutes at the widest point.',
      'Lean forward slightly for more glute activation.',
    ],
  },
  'weighted-hip-abduction': {
    description: 'A hip abduction exercise using added weight for greater resistance. Targets the outer glutes and hip stabilizers.',
    instructions: [
      'Sit on a bench with a resistance band or weight on your knees.',
      'Push your knees apart against the resistance.',
      'Return to the starting position with control.',
    ],
    tips: [
      'Focus on squeezing your glutes to drive the movement.',
      'Use progressive resistance as you get stronger.',
    ],
  },
  'barbell-lunge': {
    description: 'A lunge variation with a barbell on the back for heavier loading. Builds unilateral leg strength and stability.',
    instructions: [
      'Place a barbell on your upper back.',
      'Step forward and lower your back knee toward the floor.',
      'Push off your front foot to return to standing.',
    ],
    tips: [
      'Keep your torso upright and core braced.',
      'Start with lighter weight to master balance.',
    ],
  },
  'rope-facepull': {
    description: 'A face pull performed specifically with a rope attachment. Targets rear delts, rhomboids, and rotator cuff muscles.',
    instructions: [
      'Set a cable with rope attachment at face height.',
      'Pull the rope toward your face, separating the ends.',
      'Externally rotate at the end so your fists are beside your ears.',
      'Return to start with control.',
    ],
    tips: [
      'Pull apart at the end of the movement for rear delt emphasis.',
      'Use light to moderate weight with higher reps.',
    ],
  },
  'reverse-cable-fly': {
    description: 'A cable exercise for the rear delts performed by opening the arms against cable resistance. Constant tension throughout.',
    instructions: [
      'Set cables at chest height with no attachment (use the ball stops).',
      'Cross the cables and grab the opposite handle.',
      'Open your arms wide, squeezing your rear delts.',
      'Return to the crossed position with control.',
    ],
    tips: [
      'Keep a slight bend in your elbows.',
      'Focus on the squeeze in your rear delts.',
    ],
  },
  'overhead-barbell-press': {
    description: 'A strict standing overhead press with a barbell. Builds raw shoulder strength and overhead stability.',
    instructions: [
      'Stand with the bar racked on your front delts.',
      'Brace your core and press the bar straight overhead.',
      'Lock out at the top with the bar over your mid-foot.',
      'Lower with control to your shoulders.',
    ],
    tips: [
      'Keep your glutes and abs tight to protect your lower back.',
      'Move your head back as the bar passes your face.',
    ],
  },
  'dip': {
    description: 'A compound bodyweight exercise targeting the triceps, chest, and front delts. An upright torso emphasizes triceps.',
    instructions: [
      'Grip the dip bars and support yourself with arms extended.',
      'Lower yourself until your upper arms are parallel to the floor.',
      'Push yourself back up to the starting position.',
    ],
    tips: [
      'Stay upright for tricep emphasis, lean forward for chest emphasis.',
      'Keep your elbows close to your body for triceps focus.',
    ],
  },
  '45-degree-back-extension': {
    description: 'A back extension performed on a 45-degree hyperextension bench. Targets the lower back, glutes, and hamstrings with a comfortable angle.',
    instructions: [
      'Position yourself on the 45-degree bench with your hips on the pad.',
      'Lower your torso toward the floor.',
      'Raise back up until your body forms a straight line.',
    ],
    tips: [
      'Do not hyperextend past a straight body position.',
      'Hold a weight plate for added resistance.',
    ],
  },
  'triceps-pressdown': {
    description: 'A cable triceps exercise pushing the weight downward. The classic isolation movement for tricep development.',
    instructions: [
      'Stand at a cable machine with a bar or rope at head height.',
      'Push the attachment down until your arms are fully extended.',
      'Return to start with control.',
    ],
    tips: [
      'Keep your elbows pinned to your sides.',
      'Squeeze your triceps at full extension.',
    ],
  },
  'cable-lat-pullover': {
    description: 'A cable exercise that isolates the lats through a pullover motion. Provides constant tension through the full range of motion.',
    instructions: [
      'Stand facing a high cable with a straight bar or rope attachment.',
      'With arms slightly bent, pull the attachment down in an arc to your thighs.',
      'Return to the top with control.',
    ],
    tips: [
      'Keep your arms nearly straight; the movement comes from your shoulders.',
      'Squeeze your lats at the bottom of the movement.',
    ],
  },
  'dumbbell-lat-pullover': {
    description: 'A dumbbell exercise that stretches and contracts the lats and serratus. Performed lying on a bench with the weight behind your head.',
    instructions: [
      'Lie on a bench holding a dumbbell above your chest with both hands.',
      'Lower the dumbbell behind your head in an arc, stretching your lats.',
      'Pull the dumbbell back over your chest.',
    ],
    tips: [
      'Keep a slight bend in your elbows.',
      'Focus on the lat stretch at the bottom.',
      'Use moderate weight and focus on the stretch and squeeze.',
    ],
  },
  'push-up': {
    description: 'A fundamental bodyweight exercise that targets the chest, triceps, and front delts. Requires no equipment and can be done anywhere.',
    instructions: [
      'Start in a plank position with hands slightly wider than shoulder-width.',
      'Lower your body until your chest nearly touches the floor.',
      'Push yourself back up to the starting position.',
    ],
    tips: [
      'Keep your body in a straight line from head to heels.',
      'Do not let your hips sag or pike up.',
      'Fully extend your arms at the top of each rep.',
    ],
  },
  'triceps-kickback': {
    description: 'A dumbbell triceps isolation exercise performed bent over. Targets the triceps through elbow extension.',
    instructions: [
      'Bend over with one hand on a bench for support.',
      'Hold a dumbbell with your upper arm parallel to the floor.',
      'Extend your forearm back until your arm is straight.',
      'Return to the starting position with control.',
    ],
    tips: [
      'Keep your upper arm stationary; only your forearm should move.',
      'Squeeze the tricep at full extension.',
      'Use lighter weight for strict form.',
    ],
  },
  'stiff-leg-deadlift': {
    description: 'A deadlift variation with minimal knee bend that maximally targets the hamstrings and lower back. Similar to the RDL but with straighter legs.',
    instructions: [
      'Stand holding a barbell at hip height.',
      'Keeping your legs nearly straight, hinge at the hips.',
      'Lower the bar toward the floor until you feel a deep hamstring stretch.',
      'Return to standing by driving your hips forward.',
    ],
    tips: [
      'Keep a very slight bend in your knees; do not lock them.',
      'Maintain a flat back throughout.',
    ],
  },
  'dumbbell-press': {
    description: 'A general pressing exercise using dumbbells that can be performed flat, incline, or overhead for different muscle emphasis.',
    instructions: [
      'Hold dumbbells at the pressing position for your chosen angle.',
      'Press the dumbbells up until your arms are extended.',
      'Lower with control.',
    ],
    tips: [
      'Use a controlled tempo on both the press and the lowering.',
      'Keep your wrists straight and stacked over your elbows.',
    ],
  },
  'incline-dumbbell-fly': {
    description: 'A fly movement performed on an incline bench that targets the upper chest. Provides a deep stretch of the upper pec fibers.',
    instructions: [
      'Set a bench to 30-45 degrees. Hold dumbbells above your chest.',
      'Open your arms wide in an arc, lowering the dumbbells to your sides.',
      'Squeeze your chest and bring the dumbbells back together.',
    ],
    tips: [
      'Keep a slight bend in your elbows throughout.',
      'Use lighter weight than pressing movements.',
    ],
  },
  'machine-row': {
    description: 'A rowing exercise performed on a machine. Provides a guided movement path for targeting the back with consistent resistance.',
    instructions: [
      'Sit at the machine and grip the handles.',
      'Pull the handles toward your torso, squeezing your back.',
      'Return to the start position with control.',
    ],
    tips: [
      'Focus on pulling with your back, not just your arms.',
      'Squeeze your shoulder blades together at the peak contraction.',
    ],
  },
  'sissy-squat': {
    description: 'An advanced quad isolation exercise where you lean back while squatting. Places extreme tension on the quadriceps.',
    instructions: [
      'Stand holding a support for balance.',
      'Rise onto your toes and lean your torso back as you bend your knees.',
      'Lower until your knees are fully bent and your torso leans back.',
      'Push through your quads to return to standing.',
    ],
    tips: [
      'This is an advanced movement; start with partial range of motion.',
      'Keep your hips extended; the movement should be at the knees.',
    ],
  },
  'reverse-lunge': {
    description: 'A lunge variation where you step backward. Generally easier on the knees than forward lunges while still targeting quads and glutes.',
    instructions: [
      'Stand with feet together, holding dumbbells at your sides.',
      'Step one foot backward and lower your back knee toward the floor.',
      'Push off your back foot to return to standing.',
    ],
    tips: [
      'Reverse lunges are easier to balance than forward lunges.',
      'Keep your front shin vertical throughout.',
    ],
  },
  'band-pull-apart': {
    description: 'A shoulder health exercise using a resistance band. Targets the rear delts and upper back muscles. Great for warm-ups and posture.',
    instructions: [
      'Hold a resistance band at shoulder height with arms extended.',
      'Pull the band apart by squeezing your shoulder blades together.',
      'Return to the starting position with control.',
    ],
    tips: [
      'Keep your arms straight throughout.',
      'Use a lighter band and higher reps for shoulder health.',
    ],
  },
  'trap-bar-deadlift': {
    description: 'A deadlift variation using a trap (hex) bar that places less stress on the lower back. The neutral grip and center of gravity make it more accessible.',
    instructions: [
      'Stand inside the trap bar with feet hip-width apart.',
      'Bend down and grip the handles at your sides.',
      'Drive through your feet to stand up, extending your hips and knees.',
      'Lower the bar back down with control.',
    ],
    tips: [
      'The neutral grip is easier on the lower back than a barbell.',
      'Keep your chest up and back flat.',
      'This is a great alternative to conventional deadlifts.',
    ],
  },
  'dumbbell-shrug': {
    description: 'A trap isolation exercise using dumbbells. The dumbbells allow a natural arm position at your sides for comfortable shrugging.',
    instructions: [
      'Stand holding dumbbells at your sides.',
      'Shrug your shoulders straight up toward your ears.',
      'Hold briefly at the top and lower with control.',
    ],
    tips: [
      'Do not roll your shoulders; straight up and down is safest.',
      'Use straps if your grip limits you.',
    ],
  },
}

export function getExerciseContent(exerciseId: string): ExerciseContent | null {
  return EXERCISE_CONTENT[exerciseId] || null
}
