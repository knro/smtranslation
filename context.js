// Notes for translators: what a string means and where it appears.
//
// Key: the English key path (as in en.js). Value: a short note. Say where the text is shown, what it refers to,
// how much room it has, and what each {0}, {1} stands for. Write a note for every new key; keys added before this
// file existed are being filled in over time.
//
// This file is not loaded by the apps. It only exists for translators and for the i18n test.

const context = {
	// Ekos Unified mode (3.5)
	"general.more":
		"Title of the folded section at the foot of a Focus, Align or Guide card in the Ekos tab: a few more fields and buttons. Not \"More settings\": a Settings button stands just above it and opens another page. One word (about 10 characters).",
	"general.unified":
		"Option of the Ekos layout setting (Settings › Preferences › Ekos layout): every Ekos module on one screen, a column of module cards beside the image. The other option is general.basic, the guided step-by-step mode. Very short (about 10 characters).",
	"settings.ekos_layout":
		"Label of a two-option setting in Settings › Preferences that chooses how the Ekos tab looks: general.basic or general.unified. Short (about 20 characters).",
	"general.rotator":
		"Label under an icon in Unified mode's right-hand rail that opens the field rotator's quick control. One word, very short (about 10 characters).",
	"general.switch_camera":
		"Accessible name and list title of the arrow beside the camera's name in the top status bar: picks which optical train (and so which camera) Capture uses.",
	"general.switch_camera_busy":
		"Shown instead of general.switch_camera while the arrow is disabled because the camera is capturing.",
	"general.card_settings":
		"Accessible name of the settings (tune) icon in a Unified mode card's title row: opens that module's settings page over the image. {0} is the module's name (Capture, Focus, Align, Guide, Scheduler).",
	"ekos.steps.polar":
		"Polar Alignment's name under its round dial on the image's left edge (Unified mode): one word, about 9 characters at most.",
	"ekos.steps.focus":
		"The Focus module's name under its round dial on the image's left edge (Unified mode); its card has the full title, tourGuide.title_focus. One short word, about 9 characters at most: a longer one is cut with \"...\".",
	"ekos.steps.scheduler":
		"The Scheduler's name under its round dial (a calendar) on the image's left edge (Unified mode); its card has the full title, tourGuide.title_scheduler. One short word, about 9 characters at most, such as \"Agenda\": a longer one is cut with \"...\".",
	"ekos.steps.skipped":
		"Under a module's dial: the user chose Skip for this step. About 12 characters at most.",
	"ekos.steps.off_by":
		"Under the Polar Alignment and Align dials once done: how far off the result is. {0} is an angle such as 0.8′ or 12″. About 12 characters at most.",
	"ekos.steps.next_step":
		"Title of the hint beside a dial that offers the next step of the night. {0} is the module's name (Focus, Align ...).",
	"ekos.steps.show_log":
		"Button under a problem (a module stopped by itself): opens Ekos' log.",
	"ekos.steps.purpose_polar":
		"What Polar Alignment is for, in the next step's hint. The load is what the mount carries: telescope and accessories. Do not say a permanent pier can skip it: a change of weight moves the axis there too.",
	"ekos.steps.purpose_focus":
		"What focusing is for, in the next step's hint: one short line.",
	"ekos.steps.purpose_align":
		"What Align (plate solving, then centering) is for, in the next step's hint: one short line.",
	"ekos.steps.purpose_guide":
		"What guiding is for, in the next step's hint: one short line.",
	"ekos.steps.purpose_capture":
		"What Capture is for, in the next step's hint: one short line.",
	"general.job_progress":
		"In the title row of Unified mode's Capture and Scheduler cards while a job runs: {0} is the running job's place in the list, {1} how many jobs there are (\"Job 2/3\"). Singular of general.jobs. Very short (about 10 characters): Capture adds the job's photos after it (\"Job 2/3 · 4/5\").",
	"ekos.collapse_polar.move_star":
		"Second choice of the polar alignment refresh's method on Unified mode's Polar Alignment card, beside \"Plate Solve\": the user moves a star to correct the error instead of the app plate-solving each frame (Ekos' \"Move Star & Calc Error\"). Short, it shares a two-option switch.",
	"tourGuide.description_choose_layout":
		"Text of the guided tour's \"Mode Switch\" step (tourGuide.title_toggle_mode) in the Ekos tab: tells the user the Ekos layout is now chosen in Settings › Preferences, between general.basic and general.unified. Replaces tourGuide.description_toggle_mode, which older app versions still show. Use the same names as general.basic, general.unified and the Settings and Preferences screens.",
	"setting_tips.mount.train":
		"Tooltip beside \"Train\" in Ekos' Mount settings page: which optical train's mount the page sets up.",
	"setting_tips.mount.time_source":
		"Tooltip beside \"Time source\" in Ekos' Mount settings page (a dropdown with KStars or the mount's name, and a check box). Explains both choices and the check box.",
	"setting_tips.mount.location_source":
		"Tooltip beside \"Location source\" in Ekos' Mount settings page (a dropdown with KStars or the mount's name, and a check box). Explains both choices and the check box.",
	"setting_tips.mount.alt_limits":
		"Tooltip beside \"Enable Alt Limits\" (with Min and Max in degrees) in Ekos' Mount settings page: what the altitude limits do.",
	"setting_tips.mount.ha_limit":
		"Tooltip beside \"Max. HA (hours)\" in Ekos' Mount settings page: the hour angle past the meridian at which Ekos stops the mount.",
	"general.graphs":
		"Label under an icon at the bottom of Unified mode's right-hand rail: shows or hides a small panel over the image with the Align, Focus or Guide module's latest frame and its graph (error plot, HFR curve, drift chart). Short, one word if possible.",
	"general.accessories":
		"Label under an icon in Unified mode's right-hand rail, and the title of the page it opens: the controls of the rig's extra devices (dome, dust cap, light box, polar aligner, relays). One word, short (about 12 characters).",
	"ekos.relays.heading":
		"Title of a card on the Accessories page: the outputs of a relay board (e.g. Waveshare, Dragonfly) that switch power or other equipment on and off. Short (about 15 characters).",
	"ekos.relays.pulse":
		"Button on the Relays card; the time follows in brackets, e.g. \"Pulse (500 ms)\": turns the output on for that time only. Very short (about 10 characters).",
	"ekos.relays.turn_off":
		"The same button while the output is on: turns it off now. A verb, short (about 12 characters).",
	"ekos.relays.unknown":
		"Under a relay's name on the Relays card: the device has not told yet whether the output is on or off. Short (about 25 characters).",
	"ekos.relays.failed":
		"Under a relay's name on the Relays card: the device refused the last switch. Short (about 30 characters).",
	"ekos.relays.roof_note":
		"Under a relay's name on the Relays card, in place of using its switch: the observatory's roof driver uses this output, so the roof is moved from the Dome card (ekos.collapse_dome) of the same page. Short (about 45 characters).",
	"ekos.relays.pulse_time":
		"Label of a number field while the Relays card is edited: how long the output stays on, in milliseconds. Short (about 15 characters).",
	"ekos.relays.pulse_note":
		"Note under those fields; 0 is the value to enter for an output that stays on until it is turned off. Two short sentences.",
	"ekos.relays.ask":
		"Label of a check box while the Relays card is edited: show a question before this relay is switched on or off. Short (about 25 characters).",
	"ekos.relays.confirm_on":
		"Title of a question with Cancel and Yes. {0}: the relay's name as the user wrote it, e.g. \"Mount power\".",
	"ekos.relays.confirm_off":
		"As ekos.relays.confirm_on, for turning it off.",
	"ekos.polar_aligner.heading":
		"Title of a card on the Accessories page and on the Polar Alignment card: a motorized base (e.g. MLAstro RPA, Avalon UPAS) that turns the mount in azimuth and altitude to correct its polar alignment. Short (about 20 characters).",
	"ekos.polar_aligner.step":
		"First option of a two-option switch on the Polar Aligner card: each tap on an arrow moves the device by the chosen step size. The other option is ekos.polar_aligner.hold. Very short (about 10 characters).",
	"ekos.polar_aligner.hold":
		"Second option of that switch: the device keeps moving while an arrow is held down (jogging). A verb, press and hold. Very short (about 12 characters).",
	"ekos.polar_aligner.step_size":
		"Label on the Polar Aligner card over the choice of how far one tap moves the device, as an angle (1', 5', 30', 1°). Short (about 18 characters).",
	"ekos.polar_aligner.speed":
		"Label on the Polar Aligner card of the device's motor speed; the unit follows in brackets when the device gives one. Short (about 15 characters).",
	"ekos.polar_aligner.set_home":
		"Button on the Polar Aligner card: makes the device's current position its home (zero) position. Home is a position of the motors, not the app's home page. Short (about 15 characters).",
	"ekos.polar_aligner.return_home":
		"Button beside ekos.polar_aligner.set_home: moves the device back to its home position. Short (about 15 characters).",
	"ekos.polar_aligner.hold_note":
		"Warning on the Polar Aligner card while ekos.polar_aligner.hold is chosen. To coast: the motors take a moment to stop, so the device moves on a little after the arrow is released. Two short sentences.",
	"general.prep":
		"Name under the middle of the Guide card's three status lights (Idle, Prep, Run): lit while the guider prepares (calibrates). Very short (about 6 characters), an abbreviation is fine.",
	"general.run":
		"Name under the last of the Guide card's three status lights (Idle, Prep, Run): lit while guiding runs. Very short (about 6 characters).",
	"general.stage":
		"Label of a row on Unified mode's Polar Alignment card: which stage polar alignment is at (e.g. Capturing, Solving). Short (about 12 characters).",
	"general.total_error":
		"Label of a row on Unified mode's Polar Alignment card: the polar alignment error, both axes together, as an angle. Short (about 18 characters).",
	"general.altitude_error":
		"Label of a row on Unified mode's Polar Alignment card: the polar alignment error in altitude, as an angle. Short (about 18 characters).",
	"general.azimuth_error":
		"Label of a row on Unified mode's Polar Alignment card: the polar alignment error in azimuth, as an angle. Short (about 18 characters).",
	"general.stop_capture_title":
		"Title of the question asked when Stop is pressed on Unified mode's Capture card while a capture session runs. One short question.",
	"general.stop_capture_body":
		"Body of that question: stopping loses the photo being exposed, the photos already taken are kept. One or two short sentences.",

	// Power dashboard, Settings card (SM Pro controllers)
	"controller.active_gps_antenna_tooltip":
		"Tooltip of the Active GPS Antenna switch on the Power dashboard. On = an active (powered) antenna is connected, off = a passive one. One or two short sentences.",
	"controller.gps_recovery":
		"Label of a switch on the Power dashboard (SM Pro X controller), shown above Active GPS Antenna. When on, the controller tries to recover a GPS that has no fix. Short (about 25 characters).",
	"controller.gps_recovery_tooltip":
		"Tooltip of the Automatic GPS Recovery switch: what the controller does when the GPS has no fix after it connects. Keep the numbers.",
	"controller.gps_recovery_warning_title":
		"Bold first line of the orange warning block in the Automatic GPS Recovery tooltip. One short sentence.",
	"controller.gps_recovery_warning":
		"Text of the orange warning block in the Automatic GPS Recovery tooltip, under controller.gps_recovery_warning_title. 12V, dew heater, variable, USB 3 and USB 2 are the controller's output ports.",
	"controller.power_off_tooltip":
		"Tooltip of the Power Off switch on the Power dashboard: the outputs follow the equipment profile (on when it starts, off when it stops).",
	"controller.power_on_delay":
		"Label of a number setting (seconds) on the Power dashboard, under Power Off. Short (about 25 characters).",
	"controller.power_on_delay_tooltip":
		"Tooltip of Power On Delay. \"Power Off\" is the switch above it (controller.power_off): use the same words.",

	// Align
	"ekos.collapse_align.error_plot":
		"Title of the Align graph that plots the plate-solving error of each solve. Short (about 20 characters).",
	"ekos.collapse_align.error":
		"Label above the latest plate-solving error value, in arcseconds. The \" is the arcsecond sign: keep it.",

	// Troubleshoot panel on the Focus card (pulse button): the Focus version of the Align strings next to them
	"troubleshoot.focus":
		"Title of the troubleshoot panel on the Focus card, as troubleshoot.align is on the Align card. Short (about 25 characters).",
	"troubleshoot.no_report_hint_focus":
		"Shown in the Focus troubleshoot panel when nothing failed yet, under troubleshoot.no_report. \"Check-up\" is the button below it (troubleshoot.run_checkup).",
	"troubleshoot.retrying_focus":
		"Status under a fix the user applied in the Focus troubleshoot panel, while autofocus runs again to test it. Short.",
	"troubleshoot.verified_focus":
		"Shown in the Focus troubleshoot panel when autofocus succeeded after a fix. One short sentence.",

	// Status under a fix the user applied that does not run the module again by itself, e.g. one that moves the
	// focuser or the mount: the fix is only confirmed when the user runs the module again
	"troubleshoot.rerun":
		"Status under a fix the user applied in the Align troubleshoot panel, when Align does not run again by itself: the user has to run Align again to see if the fix worked. One short sentence.",
	"troubleshoot.rerun_focus":
		"Status under a fix the user applied in the Focus troubleshoot panel, e.g. moving the focuser to the last good position, when autofocus does not run again by itself: the user has to run autofocus again to see if the fix worked. One short sentence.",
	"troubleshoot.rerun_guide":
		"Status under a fix the user applied in the Guide troubleshoot panel, when guiding does not start again by itself: the user has to start guiding again to see if the fix worked. One short sentence.",
	"troubleshoot.open_advisor":
		"Button on a suggestion in the Focus troubleshoot panel. It opens Focus Advisor, the screen that finds good autofocus settings. Use the same name as the Focus Advisor screen. Short (about 25 characters).",

	// Troubleshoot panel on the Guide card (pulse button): the Guide version of the Align strings next to them
	"troubleshoot.guide":
		"Title of the troubleshoot panel on the Guide card, as troubleshoot.align is on the Align card. Short (about 25 characters).",
	"troubleshoot.no_report_hint_guide":
		"Shown in the Guide troubleshoot panel when nothing failed yet, under troubleshoot.no_report. \"Check-up\" is the button below it (troubleshoot.run_checkup).",
	"troubleshoot.retrying_guide":
		"Status under a fix the user applied in the Guide troubleshoot panel, while calibration and guiding start again to test it. Short.",
	"troubleshoot.verified_guide":
		"Shown in the Guide troubleshoot panel when calibration or guiding worked after a fix. One short sentence.",

	// Guide: Manual Pulse dialog (Guide card > arrow button)
	"ekos.collapse_guide.manual_pulse":
		"Title of the dialog that sends single guide pulses to the mount by hand.",
	// Focus, Align and Guide settings: the shared Dark Frame row
	"ekos.dark_frame":
		"Label of the Dark Frame switch row in the Focus, Align and Guide settings, also the title of its tooltip. The option subtracts a matching dark frame (or defect map) from each image; 'Dark Library' is the app's tool for creating them. Short: it sits left of a switch.",
	"ekos.modal_goto_sync.heading":
		"Title of the mount dialog that slews to or syncs on a target. \"Slew\" moves the mount to the target without plate solving (use the same word as ekos.collapse_align.action_slew); \"Sync\" tells the mount it is pointing at the target.",
	"ekos.modal_goto_sync.sent_to":
		"Line under the Slew or Sync title. {0} is the name of the mount the commands are sent to, e.g. \"Telescope Simulator\".",
	"ekos.modal_goto_sync.not_found":
		"Shown under the target search when KStars does not know the object. {0} is the name that was searched, e.g. \"M 42\".",
	"ekos.collapse_guide.pulse_sent_via":
		"Line under the Manual Pulse title. {0} is the name of the guider device the pulses are sent to, e.g. \"Guide Simulator\".",
	"ekos.collapse_guide.pulse_no_guider":
		"Shown instead of the line above when the guide optical train has no guider. \"Optical Trains\" is the name of the Setup screen, use the same words as for optical_trains.",
	"ekos.collapse_guide.pulse_length":
		"Heading above the pulse duration input (in milliseconds).",
	"ekos.collapse_guide.pulse_moved":
		"Heading above two values: how far the mount moved in RA and DEC since the dialog opened or Reset was pressed.",
	"ekos.collapse_guide.pulse_moved_hint":
		"Small help text under those two values. Reset is the button next to them (general.reset).",

	// Community: booking calendar and hours page, time other renters already hold
	"community.booking.legend_requested":
		"Help text under the booking calendar, after the legend for booked days. The dot is a small mark under the day number. Some hours of that night are already requested by someone, so they cannot be booked, but the other hours can.",
	"community.booking.day_fully_booked":
		"Shown on the hours page instead of the slider when hours other renters already requested or booked leave no free stretch long enough on that day.",
	"community.booking.gap_note":
		"Small note under the hours slider of a booking request. {0} is a number of minutes, always 5. We are the observatory's side: nobody can book right before or after another booking, as the telescope has to stop, park and get ready for the next renter.",
	"community.booking.free_hours":
		"Title above buttons listing the stretches of the night still free after other bookings, such as \"7:00 PM - 9:00 PM\". Tapping one moves the hours slider into it. Short.",

	// Community: paid rentals, imaging jobs, reviews and chat files
	"community.booking.status_awaiting_payment":
		"Status of a booking the owner approved and the renter has not paid yet. Short, shown in a small pill.",
	"community.booking.imaging_job":
		"A kind of rental: the observatory takes photos for the renter by itself, and the renter never controls the equipment. Shown as a label.",
	"community.booking.takes_imaging_jobs":
		"Mark on an observatory card, and the name of the filter that lists only such observatories. See community.booking.imaging_job. Short.",
	"community.booking.job_photos":
		"{0} is how many photos were taken so far, {1} how many were ordered.",
	"community.booking.job_expected":
		"{0} is a date and time.",
	"community.booking.reviews_average":
		"Average stars and, in brackets, the number of reviews, e.g. \"4.5 of 5 (12)\".",
	"community.booking.session_ending":
		"Warning to somebody using a rented observatory. {0} is a number from 1 to 10.",
	"community.messages.file_too_big":
		"{0} is a number of megabytes.",
	"community.messages.file_removed":
		"{0} is a file name. Chat files are deleted after 12 months.",
	"community.booking.status_completed":
		"Status of a booking whose time is over. Short, shown in a small pill.",
	"community.booking.pay_renter":
		"To the person who rents an observatory, on the booking page.",
	"community.booking.pay_owner":
		"To the observatory's owner, on the booking page, while the renter has not paid yet.",
	"community.booking.pay_title":
		"Title of the card with a booking's payment.",
	"community.booking.pay_line":
		"{0} is an amount, {1} a number of hours, {2} the price of an hour.",
	"community.booking.pay_state_unpaid":
		"State of a payment.",
	"community.booking.pay_state_expired":
		"State of a payment: the time to pay is over.",
	"community.booking.pay_state_held":
		"State of a payment: EkosLive has the money and pays the owner later.",
	"community.booking.pay_state_settling":
		"State of a payment.",
	"community.booking.pay_state_disputed":
		"State of a payment: the renter reported a problem.",
	"community.booking.pay_state_released":
		"State of a payment.",
	"community.booking.pay_state_refunded":
		"State of a payment.",
	"community.booking.pay_state_partially_refunded":
		"State of a payment.",
	"community.booking.pay_refunded_amount":
		"{0} is an amount.",
	"community.booking.pay_owner_share":
		"To the observatory's owner. {0} is their amount, {1} a percent and {2} EkosLive's amount.",
	"community.booking.pay_processing":
		"PayPal has not finished the payment yet.",
	"community.booking.pay_until_renter":
		"{0} is a date and time.",
	"community.booking.pay_until_owner":
		"{0} is a date and time.",
	"community.booking.pay_with_paypal":
		"Button. {0} is an amount.",
	"community.booking.pay_from_wallet":
		"Button: pays from the user's EkosLive balance.",
	"community.booking.pay_wallet_sure":
		"Question after pay_from_wallet. {0} and {1} are amounts.",
	"community.booking.pay_safe":
		"Under the pay buttons.",
	"community.booking.pay_release_job":
		"While an imaging job is not finished.",
	"community.booking.pay_release_at":
		"{0} is a date and time.",
	"community.booking.pay_on_hold":
		"PayPal checks a payment, e.g. after a complaint.",
	"community.booking.pay_confirm":
		"Button for the renter once the rental is over.",
	"community.booking.pay_confirm_sure":
		"Question after pay_confirm. {0} is an amount.",
	"community.booking.pay_report":
		"Button for the renter.",
	"community.booking.pay_report_hint":
		"Hint in the empty text box of a report.",
	"community.booking.pay_report_send":
		"Button that sends the report.",
	"community.booking.pay_cancel_unpaid":
		"Question before a booking is canceled.",
	"community.booking.pay_cancel_paid":
		"The same question for a paid booking. {0} is the amount that goes back, {1} the whole price.",
	"community.booking.pay_back_paypal":
		"Under pay_cancel_paid: where the money goes.",
	"community.booking.pay_back_wallet":
		"As pay_back_paypal.",
	"community.booking.pay_done":
		"After paying.",
	"community.booking.pay_pending":
		"After paying, when PayPal needs more time.",
	"community.booking.pay_closed":
		"After coming back from PayPal too late.",
	"community.booking.pay_not_finished":
		"After coming back from PayPal without paying.",
	"community.booking.pay_unsure":
		"When the answer about a payment did not arrive.",
	"community.booking.pay_failed":
		"When something about a payment did not work.",
	"community.booking.pay_load_failed":
		"In place of the payment.",
	"community.booking.pay_messages":
		"Title above the messages of the renter and the owner about one rental.",
	"community.booking.pay_messages_about":
		"While there are no messages.",
	"community.booking.pay_message_percent":
		"A line among the messages: somebody proposed a refund. {0} is a percent.",
	"community.booking.pay_dispute_agree":
		"While a problem is open. {0} is a date and time.",
	"community.booking.pay_dispute_team":
		"While EkosLive looks at the problem.",
	"community.booking.pay_dispute_taken_back":
		"When PayPal gave the renter the money back.",
	"community.booking.pay_offer_mine":
		"{0} is a percent, {1} an amount.",
	"community.booking.pay_offer_theirs":
		"{0} is a percent, {1} an amount.",
	"community.booking.pay_offer_accept":
		"Button. {0} is a percent.",
	"community.booking.pay_offer_accept_sure":
		"Question after pay_offer_accept. {0} is a percent, {1} an amount.",
	"community.booking.pay_percent":
		"Hint in an empty number field.",
	"community.booking.pay_propose":
		"Button beside that field.",
	"community.booking.pay_propose_sure":
		"Question after pay_propose. {0} is a percent, {1} an amount.",
	"community.booking.pay_refund_all_sure":
		"The same question for an owner who gives everything back. {0} is an amount.",
	"community.booking.pay_solved":
		"Button for the renter: takes the report back.",
	"community.booking.pay_escalate":
		"Button: EkosLive decides about the refund.",
	"community.booking.survey_release":
		"Question in the survey, for the renter.",
	"community.booking.survey_pay":
		"Answer to survey_release.",
	"community.booking.survey_problem":
		"Answer to survey_release.",
	"community.booking.survey_frozen":
		"In the survey, once survey_problem is chosen.",
	"community.booking.job_about_owner":
		"To the observatory's owner, on the page of a booking that is an imaging job.",
	"community.booking.job_about_renter":
		"To the renter, on the page of a booking that is an imaging job.",
	"community.booking.job_load_failed":
		"Shown on the booking page in place of the imaging job's progress.",
	"community.booking.job_state_waiting":
		"State of an imaging job: approved, the observatory's equipment has not taken it yet.",
	"community.booking.job_state_queued":
		"State of an imaging job: the observatory has it and will start by itself.",
	"community.booking.job_state_running":
		"State of an imaging job: photos are being taken now.",
	"community.booking.job_state_closing":
		"State of an imaging job: the photos are taken, the observatory parks and closes.",
	"community.booking.job_state_done":
		"State of an imaging job: finished.",
	"community.booking.job_state_failed":
		"State of an imaging job: it ended without a single photo.",
	"community.booking.job_on_hold":
		"State of an imaging job: stopped for now by bad weather, it goes on later.",
	"community.booking.job_look_title":
		"Title of a card on the booking page, for the observatory's owner: how an imaging job they were asked for fits among their own.",
	"community.booking.job_look_about":
		"In that card, before the owner pressed job_look.",
	"community.booking.job_look":
		"Button that asks the owner's equipment when the job would run. It starts nothing. Short.",
	"community.booking.job_look_again":
		"The same button once it was pressed. Short.",
	"community.booking.job_look_failed":
		"In that card, when the equipment or the server gave no answer.",
	"community.booking.job_busy":
		"In that card, while the equipment is taking photos and can't plan.",
	"community.booking.job_no_plan":
		"In that card, when only the length of the job is known.",
	"community.booking.job_runs":
		"{0} is a day with a start and an end time, e.g. \"Mon, Dec 28, 07:28 PM - 09:14 PM\".",
	"community.booking.job_no_time":
		"In that card, when the job has no time in the nights the equipment plans ahead.",
	"community.booking.job_invalid":
		"In that card, when the equipment refuses the job.",
	"community.booking.job_parts_planned":
		"A job has a part for each target or mosaic tile. {0} is how many have a time, {1} how many there are.",
	"community.booking.job_alone":
		"In that card, when the owner has no other jobs.",
	"community.booking.job_unchanged":
		"In that card, when the new job moves none of the owner's other jobs.",
	"community.booking.job_changed":
		"Heading of the list of the owner's own jobs that the new one moves. Each has job_now and job_with under its name.",
	"community.booking.job_now":
		"When one of the owner's jobs runs without the new job. {0} is a day with times, or job_entry_no_time.",
	"community.booking.job_with":
		"When the same job runs once the new one is approved. {0} as in job_now.",
	"community.booking.job_entry_no_time":
		"In place of a day with times, in job_now and job_with. Short.",
	"community.booking.job_times_note":
		"Small note under the times in that card.",
	"community.booking.job_length":
		"{0} is a length of time, e.g. \"2 h 15 min\": how long the job needs the equipment.",
	"community.booking.job_length_about":
		"As job_length, while it is an estimate.",
	"community.booking.job_price":
		"{0} is an amount, e.g. \"$42.50\".",
	"community.booking.job_price_about":
		"As job_price, while it is an estimate.",
	"community.booking.job_deadline":
		"{0} is a day, e.g. \"Mon, Dec 28\". The job ends by itself after it.",
	"community.booking.job_limit_altitude":
		"One of the conditions a photo is taken under, in a list with commas. {0} is degrees above the horizon.",
	"community.booking.job_limit_moon":
		"Another of these conditions. {0} is the angle between the target and the moon.",
	"community.booking.job_limit_moon_altitude":
		"Another of these conditions. {0} is how high the moon may be.",
	"community.booking.job_mosaic":
		"{0} is a target's name, {1} columns and {2} rows, e.g. \"M 31, mosaic 2 × 1\".",
	"community.booking.job_history":
		"Heading of a list of what happened to the job, with times.",
	"community.booking.job_see_photos":
		"Button that opens the app's photo viewer. Short.",
	"community.booking.job_photos_where":
		"{0} is how many photos reached the renter's storage.",
	"community.booking.job_cancel":
		"Button on the page of an approved imaging job, for the renter and the owner. Short.",
	"community.booking.job_confirm_cancel":
		"Question after job_cancel, with Yes and No.",
	"community.booking.plan_title":
		"Title of the page where a renter plans photos a rig takes by itself, and the button that opens it.",
	"community.booking.plan_about":
		"Beside that button.",
	"community.booking.plan_not_free":
		"In place of the page while paying is not possible in the app.",
	"community.booking.plan_step_review":
		"Name of the third step: a last look before sending.",
	"community.booking.plan_pick":
		"Title above a list of galaxies, nebulae and so on.",
	"community.booking.plan_search":
		"Hint in the empty search box. M 31 and Orion are names of objects.",
	"community.booking.plan_kind_nebulae":
		"A kind of object in the sky.",
	"community.booking.plan_kind_clusters":
		"A kind of object in the sky: star clusters.",
	"community.booking.plan_kind_dark":
		"A kind of object in the sky.",
	"community.booking.plan_hours_up":
		"{0} is a number of hours the object is high enough to be photographed.",
	"community.booking.plan_not_found":
		"When a search finds nothing. The example is in hours and degrees.",
	"community.booking.plan_add":
		"Button. {0} is the name of an object.",
	"community.booking.plan_in_job":
		"Title above the objects the user has picked.",
	"community.booking.plan_full":
		"{0} is a number.",
	"community.booking.plan_move":
		"Under a picture of the sky with a frame that shows what is photographed.",
	"community.booking.plan_sky_failed":
		"In its place when the picture did not load.",
	"community.booking.plan_fixed_angle":
		"For a rig without a rotator.",
	"community.booking.plan_adjust":
		"Opens settings for the frame on the sky.",
	"community.booking.plan_coordinates":
		"J2000 is a standard for coordinates; keep it.",
	"community.booking.plan_coordinates_bad":
		"After typing coordinates.",
	"community.booking.plan_angle":
		"How much the camera is turned, in degrees.",
	"community.booking.plan_columns":
		"Of a mosaic: how many photos beside each other.",
	"community.booking.plan_rows":
		"Of a mosaic: how many photos above each other.",
	"community.booking.plan_overlap":
		"How much the photos of a mosaic overlap, in percent.",
	"community.booking.plan_next_photos":
		"Button to the second step.",
	"community.booking.plan_next_review":
		"Button to the third step.",
	"community.booking.plan_starter_lrgb":
		"Ready settings for photos of a galaxy. LRGB are filters; keep it.",
	"community.booking.plan_starter_sho":
		"Ready settings for photos of a nebula. SHO are filters; keep it.",
	"community.booking.plan_starter_color":
		"Ready settings for a rig with a color camera and no filters.",
	"community.booking.plan_same_as":
		"{0} is the name of another object in the job, whose photo settings are used.",
	"community.booking.plan_no_photos":
		"Under an object without photo settings.",
	"community.booking.plan_edit":
		"Button.",
	"community.booking.plan_add_line":
		"Button: adds photos through another filter.",
	"community.booking.plan_earlier":
		"Button and title: photo settings of the user's earlier jobs.",
	"community.booking.plan_use":
		"Button beside each of those.",
	"community.booking.plan_use_all":
		"Button.",
	"community.booking.plan_type":
		"Above the choices Light, Flat, Dark and Bias.",
	"community.booking.plan_seconds":
		"Exposure time.",
	"community.booking.plan_count":
		"Above a number.",
	"community.booking.plan_pick_filter":
		"When a filter is not chosen yet.",
	"community.booking.plan_was":
		"{0} is the name of a filter on another rig.",
	"community.booking.plan_temperature":
		"Of the camera.",
	"community.booking.plan_dither":
		"After how many photos the telescope moves a little, which gives cleaner pictures.",
	"community.booking.plan_delay":
		"Between two photos.",
	"community.booking.plan_as_rig":
		"Hint in an empty number box: the setting is left as it is. Keep it very short.",
	"community.booking.plan_checking":
		"While the server checks the job.",
	"community.booking.plan_good":
		"When the check found nothing wrong.",
	"community.booking.plan_total":
		"{0} is a length of time, {1} a number of photos.",
	"community.booking.plan_when":
		"Title above the limits for the photos.",
	"community.booking.plan_min_altitude":
		"Above a number of degrees.",
	"community.booking.plan_moon_distance":
		"Above a number of degrees.",
	"community.booking.plan_moon_altitude":
		"Above a number of degrees.",
	"community.booking.plan_limits_about":
		"Under those three.",
	"community.booking.plan_note":
		"Above a text box.",
	"community.booking.plan_next_title":
		"Title above four short texts.",
	"community.booking.plan_next_owner":
		"What happens after sending the request, 1 of 4.",
	"community.booking.plan_next_wait":
		"2 of 4.",
	"community.booking.plan_next_rig":
		"3 of 4.",
	"community.booking.plan_next_cancel":
		"4 of 4.",
	"community.booking.plan_sent":
		"Title of a message after sending.",
	"community.booking.plan_sent_about":
		"Text of that message.",
	"community.booking.plan_bad_photos":
		"A problem with the job. {0} is the name of an object.",
	"community.booking.plan_bad_tiles":
		"A problem with the job. {0} is the name of an object, {1} a number.",
	"community.booking.plan_bad_mosaic":
		"A problem with the job. {0} is the name of an object.",
	"community.booking.plan_bad_exposure":
		"A problem with the job. {0} is the name of an object, {1} a number.",
	"community.booking.plan_bad_filter":
		"A problem with the job. {0} is the name of an object.",
	"community.booking.plan_bad_calibration":
		"A problem with the job. Darks, flats and bias are photos that clean up the others.",
	"community.booking.plan_bad_low":
		"A problem with the job. {0} is the name of an object, {1} a number.",
	"community.booking.plan_bad_long":
		"A problem with the job. {0} is a number.",
	"community.booking.reviews":
		"Title of the section with what renters wrote about an observatory.",
	"community.booking.no_reviews":
		"In the reviews section of an observatory without reviews.",
	"community.booking.reviews_failed":
		"In the reviews section, when loading failed.",
	"community.booking.more_reviews":
		"Button under the reviews that loads older ones.",
	"community.booking.review_title":
		"Title of the card where a renter rates the observatory with stars after the rental.",
	"community.booking.your_review":
		"Title of the same card once the review is sent; shows what the user wrote.",
	"community.booking.review_placeholder":
		"Hint in the empty text box of a review.",
	"community.booking.review_public":
		"Under the review text box, before sending.",
	"community.booking.send_review":
		"Button that publishes the review.",
	"community.booking.answer_failed":
		"Error after sending a review or the survey failed.",
	"community.booking.survey_title":
		"Title of a short private survey after a rental.",
	"community.booking.survey_happy_renter":
		"Survey question to the renter, answered with Yes or No.",
	"community.booking.survey_happy_owner":
		"Survey question to the observatory's owner, answered with Yes or No.",
	"community.booking.survey_issues":
		"Label of the survey's text box.",
	"community.booking.survey_private":
		"Under the survey, before sending.",
	"community.booking.survey_send":
		"Button that sends the survey.",
	"community.booking.survey_thanks":
		"Shown in place of the survey once it is sent.",
	"community.booking.session_ending_soon":
		"The same warning as session_ending, in the last minute.",
	"community.messages.attach_file":
		"Accessibility name of the paperclip button next to the message box.",
	"community.messages.file_types":
		"Error after picking a file of another kind in a chat.",
	"community.messages.too_many_files":
		"Error after picking too many files in a chat. {0} is a number.",
	"community.messages.file_failed":
		"Error after tapping a file in a chat.",
	"community.messages.report_sent":
		"Thanks after reporting somebody from a chat to the moderators.",
	"community.messages.report_failed":
		"Error after reporting somebody from a chat failed.",

	// Community: booking hours page, almanac bar (tap a band or a sun to show its name and times)
	"community.booking.sunset":
		"Name of the sun icon on the almanac bar where the sun sets. Shown as \"Sunset: 6:20 PM\" under the bar. Short.",
	"community.booking.sunrise":
		"Name of the sun icon on the almanac bar where the sun rises. Shown as \"Sunrise: 5:06 AM\" under the bar. Short.",
	"community.booking.civil_twilight":
		"Astronomical term for the stretch after sunset (or before sunrise) when the sun is up to 6 degrees below the horizon. Shown as \"Civil Twilight: 5:30 PM - 6:00 PM\". Short.",
	"community.booking.nautical_twilight":
		"Astronomical term for the stretch when the sun is 6 to 12 degrees below the horizon. Shown as \"Nautical Twilight: 6:00 PM - 6:30 PM\". Short.",
	"community.booking.astronomical_twilight":
		"Astronomical term for the stretch when the sun is 12 to 18 degrees below the horizon, just before the sky is fully dark. Shown as \"Astronomical Twilight: 6:30 PM - 7:00 PM\". Short.",
	"community.booking.astronomical_dark":
		"Astronomical term for the part of the night when the sun is more than 18 degrees below the horizon and the sky is fully dark. Shown as \"Astronomical Dark: 7:00 PM - 5:00 AM\". Short.",

	// Community: observatory settings, Rentable switch
	// Community: the two texts an owner accepts before enabling Rentable (also on EkosLive)
	"community.observatory.rental_warning_title":
		"Title of the first rental dialog, the disclaimer of liability. 'Beta' marks the rental feature as beta.",
	"community.observatory.rental_warning":
		"Legal disclaimer of liability and assumption of risk, shown before an owner enables rentals. Lines starting with '### ' are headings, lines starting with '* ' are list items, other lines are paragraphs: keep those markers and line breaks. Keep the defined terms (the Providers) consistent. Legal text: have it reviewed by a legal translator.",
	"community.observatory.rental_agreement_title":
		"Title of the second rental dialog, the service agreement. Shown in capitals.",
	"community.observatory.rental_agreement":
		"The Observatory Rental Service Agreement an owner accepts. Lines starting with '## ' are section titles, '### ' numbered clauses, '* ' bullet points, others paragraphs: keep those markers, numbers and line breaks. 'Confirm' in the last paragraph is the button the owner presses. Legal text: have it reviewed by a legal translator.",
	"community.observatory.rentable_description":
		"Small text under the Rentable switch in the observatory settings. Rentable is community.observatory.rentable.",
	"community.observatory.rentable_needs_location":
		"Shown in orange under the disabled Rentable switch, and in an alert, when the observatory has no location yet. A short sentence.",
	"community.observatory.rentable_needs_profile":
		"Shown in orange under the disabled Rentable switch, and in an alert, when no equipment profile is synced with KStars. A short sentence.",

	// Community: observatory equipment profile, under the profile chips (owner only)
	"community.observatory.profile_synced":
		"Status line under the equipment profile chips: the profile matches a KStars profile. Short.",
	"community.observatory.profile_not_synced":
		"Status line under the equipment profile chips: the profile has not been linked to a KStars profile yet. Short.",
	"community.observatory.profile_sync":
		"Button label that links the equipment profile to a KStars profile. A verb, one word if possible.",

	// Live stacking: Masters dialog
	"ekos.livestacking.master_files":
		"Title of the dialog where the master calibration files for live stacking are chosen.",
	"ekos.livestacking.dark_master":
		"Label for the master DARK file (an averaged dark frame) subtracted from each live-stacked frame.",
	"ekos.livestacking.dark_flat":
		"Label for the master FLAT file (an averaged flat frame) used to correct vignetting and dust. Not a \"dark flat\": the key name is historical.",

	// Device tab: remote desktop on StellarMate OS 2.5 and later (replaces VNC)
	"status.remote_desktop_view.heading":
		"Title of the remote desktop screen and its row in the Device tab, on StellarMate OS 2.5 and later. Replaces the older \"VNC\" title. Short (about 20 characters).",
	"status.remote_desktop_view.alert_unreachable_title":
		"Title of the alert shown when the remote desktop page of the StellarMate cannot be loaded. Short.",
	"status.remote_desktop_view.alert_unreachable_body":
		"Body of the alert shown when the remote desktop page of the StellarMate cannot be loaded. One sentence.",
	"device.remote_desktop.update_password":
		"Button in the remote desktop screen header and title of the screen that changes the remote desktop password. Short (about 30 characters).",

	// Device tab: StellarMate OS updates (delta updates and going back to an earlier OS version)
	"status.delta_updates":
		"Title of the screen that downloads and installs a new StellarMate OS version on the device. It is the operating system of the StellarMate, not the App. Short (about 25 characters).",
	"status.rollback":
		"Title of the screen that puts the StellarMate back on an OS version it ran before an update. Not a factory reset: the user's files stay. Short (about 30 characters).",

	// Capture: rotator tool (Tools > Rotator on the Capture card)
	"ekos.collapse_camera.rotator_control.moving":
		"Status chip in the rotator tool header while the rotator is turning. One word, very short (about 10 characters).",
	"ekos.collapse_camera.rotator_control.idle":
		"Status chip in the rotator tool header while the rotator is not turning. One word, very short (about 10 characters).",
	"ekos.collapse_camera.rotator_control.alt_az_mount":
		"Chip in the rotator tool header when the mount is an altitude-azimuth (Alt-Az) mount, as opposed to an equatorial one. Very short (about 15 characters).",
	"ekos.collapse_camera.rotator_control.no_rotator":
		"Shown in the rotator tool header, in place of the rotator name, and as a warning banner when the capture optical train has no rotator. One line.",
	"ekos.collapse_camera.rotator_control.flip_tooltip":
		"Help text behind the (i) next to the Flip Policy setting (rotator_control.flip). The two choices it describes are rotator_control.flip_rotator and rotator_control.flip_position.",
	"ekos.collapse_camera.rotator_control.reverse_tooltip":
		"Help text behind the (i) next to the \"Reverse direction of Rotator\" switch (rotator_control.reverse_direction). One sentence.",
	"ekos.collapse_camera.rotator_control.derotate_tooltip":
		"Help text behind the (i) next to the \"Derotate Field\" switch, for Alt-Az mounts. \"Position angle\" is the camera position angle (rotator_control.pos_angle). One sentence.",
	"ekos.collapse_camera.rotator_control.threshold_tooltip":
		"Help text behind the (i) next to the field derotation threshold (rotator_control.derotation_threshold), in arcminutes. One sentence.",
	"ekos.collapse_camera.rotator_control.derotation_unavailable":
		"Note under the Alt-Az Field Derotation section when the mount is not an Alt-Az mount, so derotation cannot be used. One sentence.",
	"ekos.collapse_camera.rotator_control.calibrate_title":
		"Title of an info banner in the rotator tool when the camera offset (rotator_control.offset) has not been measured yet. Short (about 40 characters).",
	"ekos.collapse_camera.rotator_control.calibrate_body":
		"Body of the banner titled by rotator_control.calibrate_title. \"Capture & Solve\" is a button and \"Align\" a module: use their translated names. Keep the ° sign.",
	"ekos.collapse_camera.rotator_control.pa_east_of_north":
		"Abbreviation for \"East of North\", shown as \"PA · E of N\" in the middle of the rotator dial: the position angle is measured from north towards east. Very short (about 8 characters).",

	"ekos.solution_bar.pixel_scale":
		"Label above a small tile on the Ekos tab's Align card, beside Rotation and FOV: how much sky one camera pixel covers, e.g. 2.35\"/px (arcseconds per pixel). Use the term astrophotographers use. Short (about 15 characters), or the tiles wrap to two rows.",

	// Community > Bookings > Messages: conversations between EkosLive users
	"community.messages.messages":
		"Third tab of Community > Bookings, next to My Bookings and My Observatories: the user's conversations with other EkosLive users. Short (about 15 characters).",
	"community.messages.search_users":
		"Placeholder in the search box at the top of the Messages list. It finds people by full name or nickname to start a conversation with.",
	"community.messages.no_conversations":
		"Shown in the Messages list when the user has no conversations yet. The search box is just above it.",
	"community.messages.no_users":
		"Shown under the Messages search box when no one matches what the user typed.",
	"community.messages.load_failed":
		"Shown in the Messages list when the conversations could not be loaded. Pulling the list down reloads it.",
	"community.messages.yesterday":
		"Shown at the right of a conversation in the Messages list when its last message is from yesterday. Very short (about 10 characters).",
	"community.messages.type_message":
		"Placeholder in the box at the bottom of a conversation where the user writes a message.",
	"community.messages.send_failed":
		"Error dialog text when a message could not be sent. The text the user wrote stays in the box.",
	"community.messages.be_polite":
		"Notice at the top of every conversation, as on EkosLive's Messages page. One short sentence.",
	"community.messages.request_title":
		"Notice at the top of a conversation someone else started: their first message is a request the user must approve before replying. {0} is that person's name.",
	"community.messages.request_body":
		"Second line of the request notice (community.messages.request_title). Approve and Reject are the buttons under it (general.approve, general.reject).",
	"community.messages.confirm_approve":
		"Confirmation dialog title after pressing Approve (general.approve). A question.",
	"community.messages.confirm_reject":
		"Confirmation dialog title after pressing Reject (general.reject). The second sentence says the conversation disappears.",
	"community.messages.respond_failed":
		"Error dialog text when approving or rejecting a message request failed.",
	"community.messages.waiting_title":
		"Shown while the other person has not yet approved the user's first message; the user cannot send more until then. Also the placeholder of the disabled message box. Short.",
	"community.messages.waiting_body":
		"Second line of the waiting notice (community.messages.waiting_title). {0} is the other person's name.",
	"community.messages.start_conversation":
		"Shown in an empty conversation, before the first message. {0} is the other person's name.",
	"community.messages.select_conversation":
		"Shown on tablets in the right-hand pane of Messages when no conversation is open; the list and its search box are on the left.",

	// Capture settings > Guide Limits: the "Abort if guide deviation >" row (ekos.capture_limits.about_guide_deviation)
	// and the number under it, Ekos' GuideDeviationReps option
	"ekos.capture_limits.consecutive_samples":
		"Label of a number on the row under \"Abort if guide deviation >\": how many guide samples in a row must be over that limit before the exposure is aborted. About 35 characters.",
	"ekos.capture_limits.consecutive_samples_tooltip":
		"Tooltip for ekos.capture_limits.consecutive_samples. A sample is one guide measurement; \"the abort limit above\" is the value on the \"Abort if guide deviation >\" row.",

	// Capture settings: tooltips on every setting (General Settings, Auto Calibration, Guide Limits, Focus Limits)
	"ekos.collapse_camera.capture_settings.delay_tooltip":
		"Tooltip for Delay in Capture settings > General Settings: the pause before every captured image, in seconds.",
	"ekos.capture_auto_calibration.wall_tooltip":
		"Tooltip for the Wall checkbox in Capture settings > Auto Calibration, with the Az and Alt fields under it. A light box is a flat panel the app can switch on and off.",
	"ekos.capture_auto_calibration.park_mount_tooltip":
		"Tooltip for Park Mount in Capture settings > Auto Calibration. \"Wall\" is ekos.capture_auto_calibration.wall.",
	"ekos.capture_auto_calibration.park_dome_tooltip":
		"Tooltip for Park Dome in Capture settings > Auto Calibration.",
	"ekos.capture_auto_calibration.manual_tooltip":
		"Tooltip for the Manual choice under Flat Duration in Capture settings > Auto Calibration.",
	"ekos.capture_auto_calibration.adu_tooltip":
		"Tooltip for the ADU choice under Flat Duration in Capture settings > Auto Calibration. ADU is the pixel brightness unit; Auto is general.auto, shown when the value is 0.",
	"ekos.capture_auto_calibration.tolerance_tooltip":
		"Tooltip for Tolerance under Flat Duration in Capture settings > Auto Calibration. The numbers are an example in ADU.",
	"ekos.capture_auto_calibration.skyflats_tooltip":
		"Tooltip for the Sky flats checkbox in Capture settings > Auto Calibration. Twilight: the sky just after sunset or before sunrise.",
	"ekos.capture_limits.start_deviation_tooltip":
		"Tooltip for \"Only start if guide deviation <\" in Capture settings > Guide Limits. The value is in arcseconds.",
	"ekos.capture_limits.abort_deviation_tooltip":
		"Tooltip for \"Abort if guide deviation >\" in Capture settings > Guide Limits. \"The number of samples set below\" is ekos.capture_limits.consecutive_samples.",
	"ekos.capture_limits.refocus_n_tooltip":
		"Tooltip for \"Refocus every\" (minutes) in Capture settings > Focus Limits.",
	"ekos.capture_limits.focus_deltaT_tooltip":
		"Tooltip for \"Autofocus if ΔT° >\" in Capture settings > Focus Limits.",
	"ekos.capture_limits.refocus_meridian_tooltip":
		"Tooltip for \"Refocus after meridian flip\" in Capture settings > Focus Limits.",
	"ekos.capture_limits.refocus_on_hfr_tooltip":
		"Tooltip for \"Refocus on HFR. Use\" in Capture settings > Focus Limits. Last Autofocus, Fixed and Median Measure are the choices of the dropdown next to it (shown in English); HFR is the star size measure.",
	"ekos.capture_limits.hfr_percent_tooltip":
		"Tooltip for Threshold (%) in Capture settings > Focus Limits.",
	"ekos.capture_limits.check_every_tooltip":
		"Tooltip for \"Check every\" (frames) in Capture settings > Focus Limits.",
	"ekos.capture_limits.hfr_value_tooltip":
		"Tooltip for the HFR value (pixels) in Capture settings > Focus Limits. Last Autofocus, Fixed and Median Measure are the HFR check choices (shown in English).",

	// setting_tips.align: tooltips on the Align settings pages
	"setting_tips.align.profile":
		"Align > Settings > Preset tab, 'Profile' dropdown (Ekos option SolveOptionsProfile). StellarSolver is the name of the plate-solving library; 'plate solve' = astrometric solving of an image to find where it points.",
	"setting_tips.align.use_scale":
		"Align > Settings > Preset tab, 'Use Scale' checkbox (Ekos option AstrometryUseImageScale). Image scale = arcseconds per pixel / field width; index files are the star catalogue files the plate solver searches.",
	"setting_tips.align.use_position":
		"Align > Settings > Preset tab, 'Use Position' checkbox (Ekos option AstrometryUsePosition). 'Mount' = telescope mount; the position is the RA/Dec the mount reports.",
	"setting_tips.align.filter":
		"Align > Settings > Preset tab, 'Filter' dropdown (Ekos option alignFilter). 'Use the current filter' refers to Ekos' 'Use current' checkbox in its Align module, which is not in the app.",
	"setting_tips.align.accuracy":
		"Align > Settings > Preset tab, 'Accuracy' (arcsec), Ekos option alignAccuracyThreshold. 'Slew' is the solver action shown in the app's Align dropdown (key ekos.collapse_align.action_slew); use that exact translated label.",
	"setting_tips.align.settle":
		"Align > Settings > Preset tab, 'Settle' (ms), Ekos option alignSettlingTime. 'Slewing' = the mount moving to a new sky position.",
	"setting_tips.align.dark":
		"Align > Settings > Preset tab, 'Dark' On/Off switch (Ekos option alignDarkFrame). 'Dark Library' is the app screen of that name (key darkLibrary.title); a defect map is a map of hot/cold pixels.",
	"setting_tips.align.rotator_control":
		"Align > Settings > Rotator Control tab, 'Rotator Control' checkbox (Ekos option AstrometryUseRotator). 'Load & Slew' is the app's Align action (key ekos.collapse_align.load); use its translated label. Position angle = camera orientation on the sky.",
	"setting_tips.align.rotator_threshold":
		"Align > Settings > Rotator Control tab, 'Threshold' (arcminutes), Ekos option AstrometryRotatorThreshold.",

	// setting_tips.guide: tooltips on the Guide settings pages
	"setting_tips.guide.auto_star":
		"Translator note: Guide > Settings > Preset tab, 'Auto Star' checkbox. Ekos picks the guide star itself instead of waiting for the user to tap one.",
	"setting_tips.guide.subframe":
		"Translator note: Guide > Settings > Preset tab, 'Subframe' checkbox. 'Box' is the tracking box size option on the same tab; 'SEP Multi Star' is an Ekos star detection mode name, keep it in English.",
	"setting_tips.guide.box":
		"Translator note: Guide > Settings > Preset tab, 'Box' dropdown (8-128). The square drawn around the guide star that Ekos tracks. 'Subframe' is the checkbox on the same tab.",
	"setting_tips.guide.binning":
		"Translator note: Guide > Settings > Preset tab, 'Binning' switch (1x1 / 2x2 / 4x4). Keep the values '2x2' as written.",
	"setting_tips.guide.dark":
		"Translator note: Guide > Settings > Preset tab, 'Dark' ON/OFF switch. 'Dark Library' is the existing screen name (darkLibrary.title).",
	"setting_tips.guide.dither":
		"Translator note: Guide > Settings > Dither tab, 'Dither' checkbox. 'Non-Guide Dither Pulse' is another checkbox on the same tab (ekos.collapse_guide.non_guide).",
	"setting_tips.guide.dither_amount":
		"Translator note: Guide > Settings > Dither tab, the row 'by [N] pixels ... every [N] frames' under the Dither checkbox. Covers both numbers: dither distance and dither frequency.",
	"setting_tips.guide.algorithm":
		"Translator note: Guide > Settings > Advanced tab, the two 'Guiding Algorithm' dropdowns (RA and DEC). Standard, Hysteresis, Linear, GPG and AI Guider are dropdown values shown in English: keep them in English. 'Weights File' is a field on the AI Guiding tab (ekos.collapse_guide.ai.weights_file).",
	"setting_tips.guide.aggressiveness":
		"Translator note: Guide > Settings > Advanced tab, 'Aggressiveness' row with two numbers (RA left, DEC right). Proportional gain of the guider.",
	"setting_tips.guide.min_error":
		"Translator note: Guide > Settings > Advanced tab, 'Min error (arcsec)' row with two numbers (RA left, DEC right).",
	"setting_tips.guide.max_response":
		"Translator note: Guide > Settings > Advanced tab, 'Max response (arcsec)' row with two numbers (RA left, DEC right).",
	"setting_tips.guide.ra_directions":
		"Translator note: Guide > Settings > Advanced tab, 'Directions' section, RA column: ON/OFF button plus '+' and '-' buttons. Keep '+' and '-' as symbols.",
	"setting_tips.guide.dec_directions":
		"Translator note: Guide > Settings > Advanced tab, 'Directions' section, DEC column: ON/OFF button plus '+' and '-' buttons. Keep '+' and '-' as symbols.",
	"setting_tips.guide.pulse":
		"Translator note: Guide > Settings > Calibration tab, 'Pulse' number (milliseconds).",
	"setting_tips.guide.iterations":
		"Translator note: Guide > Settings > Calibration tab, 'Iterations' number. 'Max Move' is the option just below it (ekos.collapse_align.calibration_settings.max_move).",
	"setting_tips.guide.max_move":
		"Translator note: Guide > Settings > Calibration tab, 'Max Move' number (pixels). 'Iterations' is the option just above it (ekos.collapse_align.calibration_settings.iterations).",
	"setting_tips.guide.two_axis":
		"Translator note: Guide > Settings > Calibration tab, 'Two axis' checkbox.",
	"setting_tips.guide.auto_square_size":
		"Translator note: Guide > Settings > Calibration tab, 'Auto square size' checkbox. The 'square' is the guide star tracking box.",
	"setting_tips.guide.reset_calibration":
		"Translator note: Guide > Settings > Calibration tab, 'Reset Guide Calibration After Each Mount Slew' checkbox. Quotes the label of another checkbox on the same tab (ekos.collapse_align.calibration_settings.reuse_calibration).",
	"setting_tips.guide.weights_file":
		"Translator note: Guide > Settings > AI Guiding tab, 'Weights File' path with a folder button. 'AI Guiding Assistant' is the existing tool name (ekos.collapse_guide.ai.assistant). 'Gains' here means the guiding gains/camera gain recorded with the model.",
	"setting_tips.guide.prediction_gain":
		"Translator note: Guide > Settings > AI Guiding tab, 'AI Prediction Gain' number.",
	"setting_tips.guide.dark_guiding_interval":
		"Translator note: Guide > Settings > AI Guiding tab, 'Dark Guiding Interval' number (seconds). Quotes the 'Enable Predictive Dark Guiding' checkbox on the same tab (ekos.collapse_guide.ai.enable_dark_guiding).",
	"setting_tips.guide.proportional_backoff":
		"Translator note: Guide > Settings > AI Guiding tab, 'Scale down Proportional gain during AI ...' checkbox. 'Proportional correction' is the normal (non-AI) guide correction set by Aggressiveness.",
	"setting_tips.guide.dark_guiding":
		"Translator note: Guide > Settings > AI Guiding tab, 'Enable Predictive Dark Guiding' checkbox. 'AI Guider' is a value of the RA algorithm dropdown on the Advanced tab, shown in English: keep it in English.",

	// setting_tips.focus: tooltips on the Focus settings pages
	"setting_tips.focus.auto_select_star":
		"Focus > Settings > Advanced Settings tab. Tooltip for the 'Auto Select Star' checkbox (Ekos option focusAutoStarEnabled). 'Sub Frame' and 'Bahtinov' refer to the Sub Frame option and the Bahtinov detection method.",
	"setting_tips.focus.dark_frame":
		"Focus > Settings > Advanced Settings tab. Tooltip for the 'Dark Frame' checkbox (useFocusDarkFrame). 'Dark Library' is the app's Dark Library tool.",
	"setting_tips.focus.sub_frame":
		"Focus > Settings > Advanced Settings tab. Tooltip for the 'Sub Frame' radio button and the 'Box' size next to it (focusSubFrame, focusBoxSize). 'Box' is the label of the size control on the same row.",
	"setting_tips.focus.full_field":
		"Focus > Settings > Advanced Settings tab. Tooltip for the 'Full Field' radio button (focusUseFullField). Names the Ring Mask, Mosaic Mask and Use Weights options.",
	"setting_tips.focus.suspend_guiding":
		"Focus > Settings > Advanced Settings tab. Tooltip for the 'Suspend Guiding' checkbox (focusSuspendGuiding). OAG = off-axis guider.",
	"setting_tips.focus.guide_settle":
		"Focus > Settings > Advanced Settings tab. Tooltip for the 'Settle' number below Suspend Guiding (focusGuideSettleTime, seconds).",
	"setting_tips.focus.use_all_stars":
		"Focus > Settings > Advanced Settings tab. Tooltip for the 'Use all stars for focusing' radio button in the Mask section (focusNoMaskRB).",
	"setting_tips.focus.ring_mask":
		"Focus > Settings > Advanced Settings tab. Tooltip for the 'Ring Mask' radio button and its two % values (focusRingMaskRB, focusFullFieldInnerRadius, focusFullFieldOuterRadius).",
	"setting_tips.focus.mosaic_mask":
		"Focus > Settings > Advanced Settings tab. Tooltip for the 'Mosaic Mask' radio button and its two values (focusMosaicMaskRB, focusMosaicTileWidth in %, focusMosaicSpace in pixels).",
	"setting_tips.focus.adaptive_focus":
		"Focus > Settings > Advanced Settings tab. Tooltip for the 'Adaptive Focus' checkbox (focusAdaptive). 'Linear 1 Pass' is an algorithm name shown in English. 'Ekos filter settings' are the per-filter settings (temperature/altitude coefficients) in Ekos.",
	"setting_tips.focus.min_move":
		"Focus > Settings > Advanced Settings tab. Tooltip for 'Min. Move' next to Adaptive Focus (focusAdaptiveMinMove, focuser steps/ticks).",
	"setting_tips.focus.adapt_start":
		"Focus > Settings > Advanced Settings tab. Tooltip for the 'Adap Start Pos' checkbox (focusAdaptStart).",
	"setting_tips.focus.max_move":
		"Focus > Settings > Advanced Settings tab. Tooltip for 'Max Total Move' (focusAdaptiveMaxMove, focuser steps/ticks). 'Adap Start Pos' is the checkbox on the same row.",
	"setting_tips.focus.detection":
		"Focus > Settings > Process tab. Tooltip for the 'Detection' dropdown (focusDetection). SEP, Gradient, Threshold and Bahtinov are dropdown values shown in English.",
	"setting_tips.focus.sep_profile":
		"Focus > Settings > Process tab. Tooltip for the 'SEP Profile' dropdown (focusSEPProfile). StellarSolver is the name of the star-extraction library.",
	"setting_tips.focus.algorithm":
		"Focus > Settings > Process tab. Tooltip for the 'Algorithm' dropdown (focusAlgorithm). Iterative, Polynomial, Linear and Linear 1 Pass are dropdown values shown in English.",
	"setting_tips.focus.curve_fit":
		"Focus > Settings > Process tab. Tooltip for the 'Curve Fit' dropdown (focusCurveFit). Quadratic, Hyperbola, Parabola and the algorithm names are shown in English.",
	"setting_tips.focus.average_over":
		"Focus > Settings > Process tab. Tooltip for 'Average Over' (focusFramesCount, number of frames). Appears twice on the tab.",
	"setting_tips.focus.tolerance":
		"Focus > Settings > Process tab. Tooltip for 'Tolerance' (focusTolerance, %). Hidden when the algorithm is Linear 1 Pass.",
	"setting_tips.focus.num_of_rows":
		"Focus > Settings > Process tab. Tooltip for 'Num. of Rows' (focusMultiRowAverage), shown only with Bahtinov detection. 'Diffraction spikes' are the lines made by a Bahtinov mask.",
	"setting_tips.focus.kernel_size":
		"Focus > Settings > Process tab. Tooltip for 'Kernel Size' (focusGaussianKernelSize), shown only with Bahtinov detection.",
	"setting_tips.focus.sigma":
		"Focus > Settings > Process tab. Tooltip for 'Sigma' (focusGaussianSigma), shown only with Bahtinov detection.",
	"setting_tips.focus.use_weights":
		"Focus > Settings > Process tab. Tooltip for the 'Use Weights' checkbox (focusUseWeights). 'Full Field' is the option on the Advanced Settings tab.",
	"setting_tips.focus.r2_limit":
		"Focus > Settings > Process tab. Tooltip for 'R² Limit' (focusR2Limit, 0 to 1). R² is the coefficient of determination of the curve fit.",
	"setting_tips.focus.refine_curve_fit":
		"Focus > Settings > Process tab. Tooltip for the 'Refine Curve Fit' checkbox (focusRefineCurveFit). Peirce's criterion is a statistical outlier test.",
	"setting_tips.focus.average_hfr_check":
		"Focus > Settings > Process tab. Tooltip for 'Average HFR Check' (focusHFRFramesCount, number of frames). The in-sequence HFR check runs between frames of a capture sequence.",
	"setting_tips.focus.threshold":
		"Focus > Settings > Process tab. Tooltip for 'Threshold' (focusThreshold, %), shown only when Detection is 'Threshold' (a dropdown value shown in English).",
	"setting_tips.focus.donut_buster":
		"Focus > Settings > Donut Buster tab. Tooltip for the 'Donut Buster' checkbox (focusDonut). 'Walk' is the Mechanics-tab dropdown label, shown in English like its values Fixed Steps and CFZ Shuffle.",
	"setting_tips.focus.time_dilation":
		"Focus > Settings > Donut Buster tab. Tooltip for 'Time Dilation x' (focusTimeDilation, a multiplier of the exposure time).",
	"setting_tips.focus.outlier_rejection":
		"Focus > Settings > Donut Buster tab. Tooltip for 'Outlier Rejection' (focusOutlierRejection, a fraction 0 to 0.4). 'Refine Curve Fit' is the checkbox on the Process tab.",
	"setting_tips.focus.scan_start_pos":
		"Focus > Settings > Donut Buster tab. Tooltip for the 'Scan for Start Position' checkbox (focusScanStartPos).",
	"setting_tips.focus.scan_datapoints":
		"Focus > Settings > Donut Buster tab. Tooltip for 'Num datapoints' (focusScanDatapoints).",
	"setting_tips.focus.scan_step_factor":
		"Focus > Settings > Donut Buster tab. Tooltip for 'Initial Step Size x' (focusScanStepSizeFactor, a multiplier). 'Initial Step Size' is the option on the Mechanics tab.",
	"setting_tips.focus.scan_always_on":
		"Focus > Settings > Donut Buster tab. Tooltip for the 'Always on' checkbox below Scan for Start Position (focusScanAlwaysOn).",
	"setting_tips.focus.walk":
		"Focus > Settings > Mechanics tab. Tooltip for the 'Walk' dropdown (focusWalk). The label 'Walk' and the values Classic, Fixed Steps and CFZ Shuffle are shown in English. 'Number Steps' is the option on the same tab.",
	"setting_tips.focus.focuser_settle":
		"Focus > Settings > Mechanics tab. Tooltip for 'Settle' (focusSettleTime, seconds; called 'Focuser Settle' in Ekos).",
	"setting_tips.focus.initial_step_size":
		"Focus > Settings > Mechanics tab. Tooltip for 'Initial Step Size' (focusTicks, focuser steps/ticks, or milliseconds for timer-based focusers).",
	"setting_tips.focus.number_steps":
		"Focus > Settings > Mechanics tab. Tooltip for 'Number Steps' (focusNumSteps). Walk values Fixed Steps, CFZ Shuffle and Classic are shown in English.",
	"setting_tips.focus.max_travel":
		"Focus > Settings > Mechanics tab. Tooltip for 'Max Travel' (focusMaxTravel, focuser steps/ticks).",
	"setting_tips.focus.max_step_size":
		"Focus > Settings > Mechanics tab. Tooltip for 'Max Step Size' (focusMaxSingleStep, focuser steps/ticks).",
	"setting_tips.focus.backlash":
		"Focus > Settings > Mechanics tab. Tooltip for 'Backlash' (focusBacklash; 'Driver Backlash' in Ekos, written to the INDI focuser driver). 'AF Overscan' is the option on the same tab.",
	"setting_tips.focus.af_overscan":
		"Focus > Settings > Mechanics tab. Tooltip for 'AF Overscan' (focusAFOverscan, focuser steps/ticks). 'Backlash' is the option on the same tab.",
	"setting_tips.focus.capture_timeout":
		"Focus > Settings > Mechanics tab. Tooltip for 'Capture timeout' (focusCaptureTimeout, seconds).",
	"setting_tips.focus.overscan_delay":
		"Focus > Settings > Mechanics tab. Tooltip for 'Overscan Delay' (focusOverscanDelay, seconds). 'AF Overscan' is the option on the same tab.",
	"setting_tips.focus.motion_timeout":
		"Focus > Settings > Mechanics tab. Tooltip for 'Motion timeout' (focusMotionTimeout, seconds).",
	// Guide settings > AI Guiding tab
	"ekos.collapse_guide.ai.title":
		"Title of the section on the AI Guiding tab of Guide settings, as in Ekos (\"AI Guiding Configuration\"). Short.",
	"ekos.collapse_align.calibration_settings.reset_on_rotation":
		"Checkbox in Guide settings > Calibration Settings: clear the guide calibration when the camera field rotates (rotator or by hand). Next to reset_calibration (\"after each mount slew\").",
	"setting_tips.guide.reset_on_rotation":
		"Tooltip for ekos.collapse_align.calibration_settings.reset_on_rotation. The position angle is the camera orientation found by plate solving.",
	"ekos.collapse_align.use_current_filter":
		"First choice of the Filter dropdown in Align settings > Preset: align with whatever filter is in the wheel instead of a fixed one (Ekos' \"Use current\" box). Short (about 25 characters).",
	"setting_tips.focus.out_step_multiple":
		"Tooltip for Out Step Multiple in Focus settings > Mechanics (ekos.collapse_focus.mechanics.out_step_multiple). \"Classic\" is a walk name shown in English; \"Initial Step Size\" is ekos.collapse_focus.mechanics.initial_step_size.",
	// Dark Library (Capture > Tools > Dark Library)
	"darkLibrary.create_defect_map.no_masters":
		"Shown in the Create Defect Map and View Masters tabs when the camera of the Dark Library optical train has no master dark yet, above a \"Create Darks\" button (darkLibrary.create_darks_title). Used when the camera name is unknown; otherwise no_masters_for is shown. One or two short sentences.",
	"darkLibrary.create_defect_map.no_masters_for":
		"Same as no_masters, with the camera's device name in {0} (e.g. \"ZWO CCD ASI294MC Pro\"). One or two short sentences.",
	"setting_tips.dark_library.hot_pixels":
		"Tooltip on Hot Pixels in Dark Library > Create Defect Map. \"The number\" is the count shown next to the label; \"the threshold\" is the 0-100 field beside it. Quote the Generate Map button as it is translated (darkLibrary.create_defect_map.generate_map).",
	"setting_tips.dark_library.cold_pixels":
		"Tooltip on Cold Pixels in Dark Library > Create Defect Map, the counterpart of setting_tips.dark_library.hot_pixels for pixels darker than the median. Quote the Generate Map button as it is translated (darkLibrary.create_defect_map.generate_map).",

	// Video recording file settings (Capture > Video > Recording file)
	"ekos.capture_file.time":
		"Chip that inserts the time of day (_H_) into the recording file name. One word.",
	"ekos.capture_file.date_time":
		"Chip that inserts the date and time (_T_) into the recording file name. Short.",
	"ekos.capture_file.insert":
		"Label in front of the chips (Date, Time, Date & Time, Filter) that insert a placeholder into the file name. One word, a verb.",
	"ekos.capture_file.next_file":
		"Label above the full path of the next recording file, as built from the folder and file name. Short.",

	// Live stacking indicator (pill on the Capture view while live stacking runs)
	"ekos.livestacking.running":
		"Title of the pill shown on the Capture view while live stacking runs; tapping it opens live stacking. Short (about 20 characters).",
	"ekos.livestacking.frames_stacked":
		"Unit after the number of stacked frames in the live stacking pill, e.g. \"12 frames\". One word, plural.",

	// Scheduler settings (Scheduler > Settings, one tab per group). A "job" is one entry of the scheduler's job list
	// (ekos.scheduler.*), the "capture sequence" is the list of exposures the job takes.
	"ekos.scheduler.scheduler_settings.jobs_shutdown":
		"Card title in Scheduler settings > Advanced, above Stop Ekos after shutdown, Remember Job progress and Warm up camera before shutdown. Short (about 25 characters).",
	"setting_tips.scheduler.reference_image":
		"Tooltip on Reference image in Scheduler settings > General. FITS and XISF are file formats: keep them. \"Align\" is the step checkbox (ekos.collapse_align.heading); plate-solve = astrometric solving of an image.",
	"setting_tips.scheduler.profile":
		"Tooltip on Profile in Scheduler settings > General. An Ekos profile is a saved set of equipment drivers. \"Default\" is a dropdown entry shown in English: keep it.",
	"setting_tips.scheduler.steps":
		"Tooltip on Steps in Scheduler settings > General. Track, Focus, Align and Guide are the four step checkboxes: use their translated labels (general.track, ekos.collapse_focus.heading, ekos.collapse_align.heading, connect.guide).",
	"setting_tips.scheduler.position_angle":
		"Tooltip on Position angle in Scheduler settings > General. \"--\" is what the field shows when it is cleared with the backspace button: keep it.",
	"setting_tips.scheduler.asap":
		"Tooltip on the ASAP radio button in Scheduler settings > Job Startup. Constraints are the conditions of the Job Constraints tab.",
	"setting_tips.scheduler.start_at":
		"Tooltip on the \"On\" radio button with its date and time in Scheduler settings > Job Startup.",
	"setting_tips.scheduler.min_altitude":
		"Tooltip on the minimum altitude constraint (ekos.scheduler.alt) in Scheduler settings > Job Constraints.",
	"setting_tips.scheduler.moon_separation":
		"Tooltip on Moon min. sep (ekos.scheduler.moon) in Scheduler settings > Job Constraints.",
	"setting_tips.scheduler.moon_altitude":
		"Tooltip on Moon max alt (ekos.scheduler.moon_max) in Scheduler settings > Job Constraints.",
	"setting_tips.scheduler.twilight":
		"Tooltip on Twilight in Scheduler settings > Job Constraints. Quote Dusk offset, Dawn offset and the Advanced tab as translated (ekos.scheduler.scheduler_settings.dusk_offset, dawn_offset, ekos.collapse_guide.advanced).",
	"setting_tips.scheduler.artificial_horizon":
		"Tooltip on Artificial Horizon in Scheduler settings > Job Constraints. The Sky Map is the app's sky chart, which has a horizon editor.",
	"setting_tips.scheduler.sequence_completion":
		"Tooltip on Sequence Completion in Scheduler settings > Job Completion.",
	"setting_tips.scheduler.repeat_for":
		"Tooltip on Repeat for (a number of runs) in Scheduler settings > Job Completion.",
	"setting_tips.scheduler.repeat_until_terminated":
		"Tooltip on Repeat Until Terminated in Scheduler settings > Job Completion.",
	"setting_tips.scheduler.repeat_until":
		"Tooltip on Repeat until (a date and time) in Scheduler settings > Job Completion.",
	"setting_tips.scheduler.abort_none":
		"Tooltip on the None radio button in Scheduler settings > Aborted Job. An aborted job is one Ekos stopped because a step failed.",
	"setting_tips.scheduler.abort_queue":
		"Tooltip on the Queue radio button in Scheduler settings > Aborted Job. \"The delay set below\" is the seconds field of the Reschedule Errors row.",
	"setting_tips.scheduler.abort_immediate":
		"Tooltip on the Immediate radio button in Scheduler settings > Aborted Job. \"The delay set below\" is the seconds field of the Reschedule Errors row.",
	"setting_tips.scheduler.reschedule_errors":
		"Tooltip on the Reschedule Errors row in Scheduler settings > Aborted Job: a checkbox and a delay in seconds. \"As chosen above\" refers to the None / Queue / Immediate choice.",

	// Remote Desktop screen, for a rig reached over the internet (through the relay) rather than on the local network
	"connect.device_scanner.remote_desktop_needs_ultimate":
		"Shown in place of the remote desktop on the Remote Desktop screen, when the rig is reached over the internet and the account's plan is EkosLive Pro: only EkosLive Ultimate includes remote desktop there. Keep \"EkosLive Ultimate\" (the plan's name) untranslated. One sentence.",

	// Register StellarMate screen (Setup)
	"connect.register_session_expired":
		"Warning notification when registering a StellarMate fails because the user's stellarmate.com sign-in has run out and could not be renewed. The App then signs the user out and shows the sign-in page, so \"sign in again\" is the next step. \"StellarMate\" is the device: keep it untranslated. Two short sentences.",

	// Stella
	"stella.ekos_expert_only":
		"Stella's reply when the user asks it to open an Ekos page (e.g. the Dark Library) while Ekos is in Basic mode, which has none of them. \"Expert\" is the Basic / Expert mode switch in the Ekos header (general.expert): use the same word.",

	// Sky map: Schedule (3.5)
	"ekos.scheduler.target_notice.blocked_title":
		"Title of the notice at the foot of the Sky map or Targets after Schedule was tapped on a target: the target was not added, the line under it says why. {0} is the target's name, such as M 31. Short, two lines at most.",
	"ekos.scheduler.target_notice.ready_title":
		"Title of the notice at the foot of the Sky map or Targets after Schedule was tapped on a target: the target is filled in the Scheduler's form, but no job is added yet. {0} is the target's name. Short.",
	"ekos.scheduler.target_notice.adding_title":
		"Title of the notice at the foot of the Sky map or Targets after Schedule was tapped on a target, for the moment until KStars confirms it. {0} is the target's name. Short.",
	"ekos.scheduler.target_notice.added_title":
		"Title of the notice at the foot of the Sky map or Targets after Schedule was tapped on a target, once KStars has its job. {0} is the target's name. Short.",
	"ekos.scheduler.target_notice.failed_title":
		"Title of the notice at the foot of the Sky map or Targets after Schedule was tapped on a target, when KStars added no job. {0} is the target's name. Keep KStars untranslated. Short.",
	"ekos.scheduler.target_notice.blocked_offline":
		"Under target_notice.blocked_title: why. Keep KStars untranslated. One short sentence.",
	"ekos.scheduler.target_notice.blocked_access":
		"Under target_notice.blocked_title: why, for a renter whose access to the rig leaves out the Scheduler. One short sentence.",
	"ekos.scheduler.target_notice.blocked_running":
		"Under target_notice.blocked_title: why, and what to do. A job is a target with its sequence (ekos.scheduler.add_job). Two short sentences.",
	"ekos.scheduler.target_notice.needs_sequence":
		"Under target_notice.ready_title when no sequence file is chosen. The button target_notice.choose_sequence stands under it. One sentence.",
	"ekos.scheduler.target_notice.with_sequence":
		"Under target_notice.ready_title when a sequence file is chosen. {0} is its file name, such as Ha_300s.esq. The button ekos.scheduler.add_job stands under it.",
	"ekos.scheduler.target_notice.no_answer":
		"Under target_notice.failed_title when KStars gave no reason. Its log is Ekos' log. Two short sentences.",
	"ekos.scheduler.target_notice.place":
		"First part of the line under target_notice.added_title: the new job's place in the Scheduler's list. {0} is its place, {1} how many jobs there are. The line's parts are joined by a middle dot.",
	"ekos.scheduler.target_notice.captures":
		"Part of the line under target_notice.added_title, after a middle dot: what the job captures. {0} is a sequence file's name. Lower case where the language allows.",
	"ekos.scheduler.target_notice.starts":
		"Part of the line under target_notice.added_title, after a middle dot: when the job starts. {0} is a date and time, such as 16/12 18:10. Lower case where the language allows.",
	"ekos.scheduler.target_notice.press_start":
		"Last part of the line under target_notice.added_title, after a middle dot: nothing runs until the user starts the Scheduler in the Ekos tab. Use the Start button's word (general.start). Lower case where the language allows.",
	"ekos.scheduler.target_notice.choose_sequence":
		"Button of target_notice.ready_title: opens the Scheduler in the Ekos tab, where the sequence file is chosen. Short (about 20 characters).",
	"ekos.scheduler.target_notice.change_sequence":
		"Button of target_notice.ready_title when a sequence file is already chosen: opens the Scheduler to choose another. Short (about 20 characters).",
	"ekos.scheduler.target_notice.undo":
		"Button of target_notice.added_title: takes the job just added out of the Scheduler again. One word (about 12 characters).",
	"ekos.scheduler.target_notice.show_jobs":
		"Button of target_notice.added_title: opens the Ekos tab with its Jobs panel. Short (about 16 characters).",

	"ekosLivePro.pushover.paid_only":
		"Settings, Push Notification page of the app and of the EkosLive website, for an account on the free plan. Heading of the blue notice at the top; the page's switches are locked. Pro and Ultimate are the names of the paid EkosLive plans.",
	"ekosLivePro.pushover.intro":
		"Settings, Push Notification page (where alerts of the imaging session arrive: this phone or tablet, or Pushover, a separate phone app). Blue notice at the top, until alerts are turned on somewhere.",
	"ekosLivePro.pushover.step_install":
		"Settings, Push Notification, Pushover page (a separate phone app that receives the same alerts). First setup step (the app puts \"1.\" before it), above the row that opens pushover.net. Pushover is a paid app: free trial, then paid once.",
	"ekosLivePro.pushover.get_pushover":
		"Settings, Push Notification, Pushover page (a separate phone app that receives the same alerts). Row that opens pushover.net.",
	"ekosLivePro.pushover.step_key":
		"Settings, Push Notification, Pushover page (a separate phone app that receives the same alerts). Second setup step (the app puts \"2.\" before it), above the key field. Also shown alone when the key is changed. \"User key\" is Pushover's own term.",
	"ekosLivePro.pushover.save_and_test":
		"Settings, Push Notification page (Pushover, a separate phone app that receives the alerts). Button under the key field: saves the key, then sends a test alert.",
	"ekosLivePro.pushover.what_to_send":
		"Settings, Push Notification page (where alerts of the imaging session arrive: this phone or tablet, or Pushover, a separate phone app). Heading above the choices failures, problems, everything and none.",
	"ekosLivePro.pushover.failures":
		"Settings, Push Notification page (Pushover, a separate phone app that receives the alerts). Choice: the fewest alerts.",
	"ekosLivePro.pushover.failures_hint":
		"Settings, Push Notification page (Pushover, a separate phone app that receives the alerts). Explains the failures choice. The Scheduler is the Ekos module that runs jobs.",
	"ekosLivePro.pushover.problems":
		"Settings, Push Notification page (Pushover, a separate phone app that receives the alerts). Choice: failures plus warnings and errors.",
	"ekosLivePro.pushover.problems_hint":
		"Settings, Push Notification page (Pushover, a separate phone app that receives the alerts). Explains the problems choice, which adds to the one above it.",
	"ekosLivePro.pushover.everything":
		"Settings, Push Notification page (Pushover, a separate phone app that receives the alerts). Choice: the most alerts.",
	"ekosLivePro.pushover.everything_hint":
		"Settings, Push Notification page (Pushover, a separate phone app that receives the alerts). Explains the everything choice, which adds to the one above it.",
	"ekosLivePro.pushover.custom_mix":
		"Settings, Push Notification page (where alerts of the imaging session arrive: this phone or tablet, or Pushover, a separate phone app). First choice under what_to_send, only there and chosen when the switches on the website match none of the others.",
	"ekosLivePro.pushover.custom":
		"Settings, Push Notification page (where alerts of the imaging session arrive: this phone or tablet, or Pushover, a separate phone app). Explains the choice custom_mix.",
	"ekosLivePro.pushover.send_test":
		"Settings, Push Notification page (where alerts of the imaging session arrive: this phone or tablet, or Pushover, a separate phone app). Row under this_device, and on the Pushover page: sends a test alert there.",
	"ekosLivePro.pushover.online_note":
		"Settings, Push Notification page (where alerts of the imaging session arrive: this phone or tablet, or Pushover, a separate phone app). Small note under the card of receive_on.",
	"ekosLivePro.pushover.test_title":
		"Settings, Push Notification page (Pushover, a separate phone app that receives the alerts). Title of the test alert, on the phone.",
	"ekosLivePro.pushover.test_message":
		"Settings, Push Notification page (Pushover, a separate phone app that receives the alerts). Text of the test alert, on the phone.",
	"ekosLivePro.pushover.test_sent":
		"Settings, Push Notification page (Pushover, a separate phone app that receives the alerts). Shown after the test was sent.",
	"ekosLivePro.pushover.saved_test_failed":
		"Settings, Push Notification page (Pushover, a separate phone app that receives the alerts). Shown when the key was saved but the test failed.",
	"ekosLivePro.pushover.error_key":
		"Settings, Push Notification page (Pushover, a separate phone app that receives the alerts). Shown when Pushover refuses the key: mistyped, or no phone is signed in to that Pushover account.",
	"ekosLivePro.pushover.error_sign_in":
		"Settings, Push Notification page (Pushover, a separate phone app that receives the alerts). Shown when EkosLive refuses the account's sign-in.",
	"ekosLivePro.pushover.error_network":
		"Settings, Push Notification page (Pushover, a separate phone app that receives the alerts). Shown when there is no answer from ekoslive.com.",
	"ekosLivePro.pushover.error_test":
		"Settings, Push Notification page (Pushover, a separate phone app that receives the alerts). Shown when a test sent with the button failed.",
	"ekosLivePro.pushover.this_device":
		"Settings, Push Notification page (where alerts of the imaging session arrive: this phone or tablet, or Pushover, a separate phone app). Label of the switch under receive_on that turns alerts in this app on or off. The device is the phone or tablet the app runs on.",
	"ekosLivePro.pushover.pushover_hint":
		"Settings, Push Notification page (where alerts of the imaging session arrive: this phone or tablet, or Pushover, a separate phone app). Small line under the row \"Pushover\", while it is not set up.",
	"ekosLivePro.pushover.open_settings":
		"Settings, Push Notification page (alerts on this phone or tablet by the StellarMate App itself, or by Pushover, a separate phone app). Button under error_permission that opens the phone's own settings of the app.",
	"ekosLivePro.pushover.error_permission":
		"Settings, Push Notification page (alerts on this phone or tablet by the StellarMate App itself, or by Pushover, a separate phone app). Shown when the phone's settings do not let StellarMate show notifications.",
	"ekosLivePro.pushover.error_device":
		"Settings, Push Notification page (alerts on this phone or tablet by the StellarMate App itself, or by Pushover, a separate phone app). Shown when alerts could not be turned on with this_device.",
	"ekosLivePro.pushover.none":
		"Settings, Push Notification page (where alerts of the imaging session arrive: this phone or tablet, or Pushover, a separate phone app). Last choice under what_to_send: no alerts at all. Agrees with \"alerts\".",
	"ekosLivePro.pushover.none_hint":
		"Settings, Push Notification page (where alerts of the imaging session arrive: this phone or tablet, or Pushover, a separate phone app). Explains the choice none.",
	"ekosLivePro.pushover.receive_on":
		"Settings, Push Notification page (where alerts of the imaging session arrive: this phone or tablet, or Pushover, a separate phone app). Heading above this_device and Pushover.",
	"ekosLivePro.pushover.not_set_up":
		"Settings, Push Notification page (where alerts of the imaging session arrive: this phone or tablet, or Pushover, a separate phone app). State at the right of the row \"Pushover\": no key saved. Very short (about 14 characters).",
	"ekosLivePro.pushover.as_backup":
		"Settings, Push Notification page (where alerts of the imaging session arrive: this phone or tablet, or Pushover, a separate phone app). State at the right of the row \"Pushover\": set up, but only used for an alert that could not be sent to this app. Very short (about 14 characters).",
	"ekosLivePro.pushover.to_pushover":
		"Settings, Push Notification, Pushover page (a separate phone app that receives the same alerts). Label of the switch that sends every alert to Pushover as well.",
	"ekosLivePro.pushover.backup_hint":
		"Settings, Push Notification, Pushover page (a separate phone app that receives the same alerts). Small line under to_pushover while that switch is off.",

	// The Ekos dashboard of the EkosLive website: module cards at the left, the camera image in the middle, a column of icons
	// at the right. The StellarMate App does not show these. An "accessible name" is read by screen readers and shown as a tooltip.
	"dashboard.status_bar_details":
		"EkosLive website, Ekos dashboard. Accessible name of the bar under the image that shows the mount's and the camera's readings.",
	"dashboard.ekos_idle":
		"EkosLive website, Ekos dashboard. In the module column while no equipment profile runs. The profile card is above this text.",
	"dashboard.ekos_offline":
		"EkosLive website, Ekos dashboard. In the module column while no equipment profile runs but the Scheduler can already be used.",
	"dashboard.close_map":
		"EkosLive website, Ekos dashboard. Accessible name of the X that closes the map of cloud cover.",
	"dashboard.no_profile_access":
		"EkosLive website, Ekos dashboard. In place of the profile card, for a guest or renter without that permission.",
	"dashboard.no_capture_access":
		"EkosLive website, Ekos dashboard. In place of the Capture card, for a guest or renter without that permission.",
	"dashboard.no_scheduler_access":
		"EkosLive website, Ekos dashboard. In place of the Scheduler card, for a guest or renter without that permission.",
	"dashboard.live_view":
		"EkosLive website, Ekos dashboard. Accessible name of the area with the latest camera image.",
	"dashboard.fold":
		"EkosLive website, Ekos dashboard. Accessible name of the arrow that folds a card or a group of images. {0} is its title.",
	"dashboard.unfold":
		"EkosLive website, Ekos dashboard. Accessible name of the arrow that opens a folded card or group of images. {0} is its title.",
	"dashboard.close_named":
		"EkosLive website, Ekos dashboard. Accessible name of the X of a card or panel. {0} is its title.",
	"dashboard.modules_strip":
		"EkosLive website, Ekos dashboard. Accessible name of the column of round module buttons (Capture, Focus, Align ...).",
	"dashboard.panels":
		"EkosLive website, Ekos dashboard. Accessible name of the column of icons on the right that open side panels.",
	"dashboard.back_to_bookings":
		"EkosLive website, Ekos dashboard. Link for a renter, back to the page with their observatory bookings.",
	"dashboard.image_tools":
		"EkosLive website, Ekos dashboard. Accessible name of the row of tools over the image (crosshair, histogram ...).",
	"dashboard.image_foot":
		"EkosLive website, Ekos dashboard. Accessible name of the area at the image's bottom edge where tools and quick controls open.",
	"dashboard.solver_frame":
		"EkosLive website, Ekos dashboard. Name beside the outline, on the sky map, of the last image that was plate solved. FOV is field of view. Short.",
	"dashboard.refresh_images":
		"EkosLive website, Ekos dashboard. Button of the images panel.",
	"dashboard.no_images":
		"EkosLive website, Ekos dashboard. In the images panel while it is empty.",
	"dashboard.live":
		"EkosLive website, Ekos dashboard. Button that goes back from an older image to the latest one, as it arrives. Very short.",
	"dashboard.optical_train":
		"EkosLive website, Ekos dashboard. Label of the menu that picks a module's optical train (telescope, camera, focuser ...).",
	"dashboard.new_preset":
		"EkosLive website, Ekos dashboard. Button: saves the capture settings under a new name.",
	"dashboard.edit_preset":
		"EkosLive website, Ekos dashboard. Button: changes the chosen capture preset.",
	"dashboard.delete_preset":
		"EkosLive website, Ekos dashboard. Button: deletes the chosen capture preset.",
	"dashboard.add_to_sequence":
		"EkosLive website, Ekos dashboard. Button of the Capture card: adds its settings as a job to the capture sequence.",
	"dashboard.no_sequence_jobs":
		"EkosLive website, Ekos dashboard. In the Jobs panel, under the capture sequence, while it is empty.",
	"dashboard.no_scheduler_jobs":
		"EkosLive website, Ekos dashboard. In the Jobs panel, under the Scheduler, while it has no jobs.",
	"dashboard.photos_of":
		"EkosLive website, Ekos dashboard. Progress of a capture job: {0} photos taken of {1}.",
	"dashboard.jobs_left":
		"EkosLive website, Ekos dashboard. Accessible name of the Jobs button. {0} is how many capture jobs are not finished.",
	"dashboard.edit_job":
		"EkosLive website, Ekos dashboard. Accessible name of a job's edit button. {0} is its number in the list.",
	"dashboard.remove_job":
		"EkosLive website, Ekos dashboard. Accessible name of a job's delete button. {0} is its number in the list.",
	"dashboard.scheduler_mark":
		"EkosLive website, Ekos dashboard. Tooltip of the mark on a target that has a Scheduler job. {0} is the job's number, {1} its state (Idle, Complete ...).",
	"dashboard.start_scheduler":
		"EkosLive website, Ekos dashboard. Accessible name of the Scheduler card's Start button.",
	"dashboard.stop_scheduler":
		"EkosLive website, Ekos dashboard. Accessible name of the Scheduler card's Stop button.",
	"dashboard.below_min_altitude":
		"EkosLive website, Ekos dashboard. Warning on a Scheduler job: its target is now lower in the sky than the job allows.",
	"dashboard.find_coordinates":
		"EkosLive website, Ekos dashboard. Button beside a Scheduler job's target name: looks up where it is in the sky.",
	"dashboard.looking_up":
		"EkosLive website, Ekos dashboard. While the target's coordinates are being looked up. KStars is the planetarium program.",
	"dashboard.not_in_kstars":
		"EkosLive website, Ekos dashboard. After looking up a target's coordinates. {0} is the name typed.",
	"dashboard.stop_title":
		"EkosLive website, Ekos dashboard. Title of the question before a running capture is stopped.",
	"dashboard.stop_body":
		"EkosLive website, Ekos dashboard. Text under stop_title.",
	"dashboard.focus_readings":
		"EkosLive website, Ekos dashboard. Accessible name of the Focus card's readings (position, star size ...).",
	"dashboard.last_solution":
		"EkosLive website, Ekos dashboard. Accessible name of the Align card's result of the last plate solve.",
	"dashboard.capture_tools":
		"EkosLive website, Ekos dashboard. Accessible name of the Capture card's wrench menu (dark library, filters, rotator ...).",
	"dashboard.flats_first":
		"EkosLive website, Ekos dashboard. Why \"Dark flats\" is disabled in the Capture tools. A flat is a calibration image.",
	"dashboard.refresh_by":
		"EkosLive website, Ekos dashboard. Polar Alignment card: label of the choice between Plate solve and Move star, the two ways it measures again.",
	"dashboard.plate_solve":
		"EkosLive website, Ekos dashboard. Polar Alignment card: one of the two ways it measures again, finding where the camera points from the stars in the image.",
	"dashboard.refresh_rate":
		"EkosLive website, Ekos dashboard. Polar Alignment card: seconds between two measurements.",
	"dashboard.solver_action":
		"EkosLive website, Ekos dashboard. Align card: label of the menu with what to do after a plate solve (Sync, Slew to target, Nothing).",
	"dashboard.accuracy":
		"EkosLive website, Ekos dashboard. Align card: how close to the target is good enough, in arcseconds (″).",
	"dashboard.load_slew_title":
		"EkosLive website, Ekos dashboard. Align card: tooltip of the Load & Slew button. To slew is to move the telescope.",
	"dashboard.load_slew_sent":
		"EkosLive website, Ekos dashboard. After Load & Slew. {0} is the image's file name.",
	"dashboard.load_slew_failed":
		"EkosLive website, Ekos dashboard. After Load & Slew. {0} is the image's file name.",
	"dashboard.edit_trains":
		"EkosLive website, Ekos dashboard. Button beside the optical train menu.",
	"dashboard.clear_gain":
		"EkosLive website, Ekos dashboard. Tooltip of the X beside the Gain field (the camera's sensitivity).",
	"dashboard.module_view":
		"EkosLive website, Ekos dashboard. Accessible name of the floating panel with a module's last image and its graph, and of the button that opens it.",
	"dashboard.module":
		"EkosLive website, Ekos dashboard. Accessible name of the choice between Align, Focus and Guide in that panel.",
	"dashboard.full_screen":
		"EkosLive website, Ekos dashboard. Button that shows that panel larger.",
	"dashboard.preview_title":
		"EkosLive website, Ekos dashboard. Tooltip of the big round Preview button. A preview is one photo that is not part of the sequence.",
	"dashboard.exposure_progress":
		"EkosLive website, Ekos dashboard. Accessible name of the ring that fills around Preview while a photo is taken.",
	"dashboard.camera_busy":
		"EkosLive website, Ekos dashboard. Tooltip of the Preview button while it cannot be pressed.",
	"dashboard.guide_status":
		"EkosLive website, Ekos dashboard. Accessible name of the Guide card's three lights (Idle, Prep, Run).",
	"dashboard.delay":
		"EkosLive website, Ekos dashboard. Guide card: seconds to wait between two guide exposures. Short.",
	"dashboard.ai_assistant":
		"EkosLive website, Ekos dashboard. Guide card: button that opens the AI guiding assistant's page.",
	"dashboard.frames.align":
		"EkosLive website, Ekos dashboard. Text in place of the Align module's last image, for screen readers.",
	"dashboard.frames.guide":
		"EkosLive website, Ekos dashboard. Text in place of the Guide module's last image, for screen readers.",
	"dashboard.frames.focus":
		"EkosLive website, Ekos dashboard. Text in place of the Focus module's last image, for screen readers.",
	"dashboard.quick.row":
		"EkosLive website, Ekos dashboard. Accessible name of the buttons at the image's top right that open the mount's and the camera's controls.",
	"dashboard.quick.mount":
		"EkosLive website, Ekos dashboard. Button: the mount's direction pads and speed, over the image.",
	"dashboard.quick.camera":
		"EkosLive website, Ekos dashboard. Button: the camera's loop, stop and preview settings, over the image.",
	"dashboard.tools.crosshair":
		"EkosLive website, Ekos dashboard. Button over the image: shows a cross at its center.",
	"dashboard.tools.target_goto":
		"EkosLive website, Ekos dashboard. Button over the image: then a click on the image moves the telescope there. GOTO is the usual word for it.",
	"dashboard.tools.histogram":
		"EkosLive website, Ekos dashboard. Button over the image: the brightness histogram and its sliders.",
	"dashboard.tools.goto_needs_solve":
		"EkosLive website, Ekos dashboard. Tooltip of target_goto while it is disabled. A plate solved image is one whose place in the sky is known.",
	"dashboard.tools.histogram_needs_image":
		"EkosLive website, Ekos dashboard. Tooltip of histogram while it is disabled.",
	"dashboard.logs.modules":
		"EkosLive website, Ekos dashboard. Accessible name of the tabs of the logs, one per module.",
	"dashboard.logs.clear":
		"EkosLive website, Ekos dashboard. Button of the logs.",
	"dashboard.logs.copy":
		"EkosLive website, Ekos dashboard. Button of the logs: copies them to the clipboard.",
	"dashboard.logs.copied":
		"EkosLive website, Ekos dashboard. In place of logs.copy for a moment after it was pressed.",
	"dashboard.logs.larger":
		"EkosLive website, Ekos dashboard. Button of the logs: larger letters.",
	"dashboard.logs.smaller":
		"EkosLive website, Ekos dashboard. Button of the logs: smaller letters.",
	"dashboard.logs.empty":
		"EkosLive website, Ekos dashboard. In the logs while a module has none.",
	"dashboard.goto.hint":
		"EkosLive website, Ekos dashboard. Over the image after pressing Target GOTO.",
	"dashboard.goto.marked":
		"EkosLive website, Ekos dashboard. Question after a click on the image. To slew is to move the telescope.",
	"dashboard.goto.parked":
		"EkosLive website, Ekos dashboard. In place of the question while the mount is parked.",
	"dashboard.goto.capturing":
		"EkosLive website, Ekos dashboard. In place of the question while a photo is taken.",
	"dashboard.images.search":
		"EkosLive website, Ekos dashboard. Accessible name of the images panel's search box.",
	"dashboard.images.search_hint":
		"EkosLive website, Ekos dashboard. Placeholder in that search box: what it searches in. Short (about 35 characters).",
	"dashboard.images.clear_search":
		"EkosLive website, Ekos dashboard. Accessible name of the search box's X.",
	"dashboard.images.ask_stella":
		"EkosLive website, Ekos dashboard. Button in the search box. Stella is the app's AI assistant.",
	"dashboard.images.stella_pick":
		"EkosLive website, Ekos dashboard. Shown while the list holds only the images Stella found. {0} is how many.",
	"dashboard.images.filters_on":
		"EkosLive website, Ekos dashboard. Button that opens the filters. {0} is how many are in force.",
	"dashboard.images.clear_all":
		"EkosLive website, Ekos dashboard. Button: removes the search and every filter.",
	"dashboard.images.remove_filter":
		"EkosLive website, Ekos dashboard. Accessible name of a filter in force, which a press removes. {0} is the filter, such as \"M 31\" or \"Last hour\".",
	"dashboard.images.frame":
		"EkosLive website, Ekos dashboard. What kind of photo an image is: Light, Dark, Bias or Flat. Short.",
	"dashboard.images.taken":
		"EkosLive website, Ekos dashboard. When an image was taken.",
	"dashboard.images.sort_by":
		"EkosLive website, Ekos dashboard. Label of a menu: Date, Target, Filter ...",
	"dashboard.images.direction":
		"EkosLive website, Ekos dashboard. Accessible name of the button that turns the sort order around.",
	"dashboard.images.any_target":
		"EkosLive website, Ekos dashboard. First choice of the Target filter: no filter.",
	"dashboard.images.any_filter":
		"EkosLive website, Ekos dashboard. First choice of the Filter menu (the colored filter in front of the camera): any of them.",
	"dashboard.images.any_frame":
		"EkosLive website, Ekos dashboard. First choice of the Frame menu (Light, Dark ...): any of them.",
	"dashboard.images.count":
		"EkosLive website, Ekos dashboard. How many images are shown of all, or which image is open: {0} of {1}. Very short.",
	"dashboard.images.no_match":
		"EkosLive website, Ekos dashboard. In the images panel when a search or filter leaves none.",
	"dashboard.images.select_all":
		"EkosLive website, Ekos dashboard. Checkbox while images are being selected.",
	"dashboard.images.select_section":
		"EkosLive website, Ekos dashboard. Accessible name of a group's checkbox. {0} is the group's title, such as \"Last night\" or \"M 31\".",
	"dashboard.images.download_title":
		"EkosLive website, Ekos dashboard. Tooltip of the Download button.",
	"dashboard.images.delete_title":
		"EkosLive website, Ekos dashboard. Tooltip of the Delete button, and the title of the question it asks.",
	"dashboard.images.delete_named":
		"EkosLive website, Ekos dashboard. Question before an image is deleted. {0} is its file name.",
	"dashboard.images.delete_unnamed":
		"EkosLive website, Ekos dashboard. The same question for an image without a file name.",
	"dashboard.images.delete_many":
		"EkosLive website, Ekos dashboard. The same question for {0} images, two or more.",
	"dashboard.images.deleted_one":
		"EkosLive website, Ekos dashboard. After one image was deleted.",
	"dashboard.images.deleted_many":
		"EkosLive website, Ekos dashboard. After {0} images, two or more, were deleted.",
	"dashboard.images.delete_failed":
		"EkosLive website, Ekos dashboard. Error message.",
	"dashboard.images.download_failed":
		"EkosLive website, Ekos dashboard. Error message.",
	"dashboard.images.cannot_delete":
		"EkosLive website, Ekos dashboard. Tooltip of the disabled Delete button. The plan is the user's subscription.",
	"dashboard.images.previous":
		"EkosLive website, Ekos dashboard. Button beside the open image.",
	"dashboard.images.next":
		"EkosLive website, Ekos dashboard. Button beside the open image.",
	"dashboard.images.details":
		"EkosLive website, Ekos dashboard. Title of the panel with an image's file name, exposure, camera ...",
	"dashboard.images.close_details":
		"EkosLive website, Ekos dashboard. Accessible name of that panel's X.",
	"dashboard.images.more_title":
		"EkosLive website, Ekos dashboard. Tooltip of the More button beside the open image.",
	"dashboard.images.share":
		"EkosLive website, Ekos dashboard. Menu entry: shares a web address of the image, or copies it.",
	"dashboard.images.link_copied":
		"EkosLive website, Ekos dashboard. After sharing, when the address was copied to the clipboard.",
	"dashboard.images.share_failed":
		"EkosLive website, Ekos dashboard. Error message.",
	"dashboard.images.open_full":
		"EkosLive website, Ekos dashboard. Menu entry: the image in its full size, in a new tab.",
	"dashboard.images.add_tag":
		"EkosLive website, Ekos dashboard. Placeholder of a text field: a tag is a word of the user's own to find the image by.",
	"dashboard.images.remove_tag":
		"EkosLive website, Ekos dashboard. Accessible name of a tag's X. {0} is the tag.",
	"dashboard.images.no_tags":
		"EkosLive website, Ekos dashboard. In an image's details while it has none.",
	"dashboard.images.telescope":
		"EkosLive website, Ekos dashboard. Label in an image's details.",
	"dashboard.images.any_time":
		"EkosLive website, Ekos dashboard. First choice of the Taken filter: no filter.",
	"dashboard.images.last_hour":
		"EkosLive website, Ekos dashboard. Choice of the Taken filter.",
	"dashboard.images.last_day":
		"EkosLive website, Ekos dashboard. Choice of the Taken filter.",
	"dashboard.images.last_week":
		"EkosLive website, Ekos dashboard. Choice of the Taken filter.",
	"dashboard.images.last_month":
		"EkosLive website, Ekos dashboard. Choice of the Taken filter.",
	"dashboard.images.last_year":
		"EkosLive website, Ekos dashboard. Choice of the Taken filter: the last 365 days.",
	"dashboard.images.newest_first":
		"EkosLive website, Ekos dashboard. Sort order of dates.",
	"dashboard.images.oldest_first":
		"EkosLive website, Ekos dashboard. Sort order of dates.",
	"dashboard.images.largest_first":
		"EkosLive website, Ekos dashboard. Sort order of numbers: exposure or file size.",
	"dashboard.images.smallest_first":
		"EkosLive website, Ekos dashboard. Sort order of numbers: exposure or file size.",
	"dashboard.images.z_to_a":
		"EkosLive website, Ekos dashboard. Sort order of names.",
	"dashboard.images.a_to_z":
		"EkosLive website, Ekos dashboard. Sort order of names.",
	"dashboard.images.tonight":
		"EkosLive website, Ekos dashboard. Title of a group of images: those of the night under way.",
	"dashboard.images.last_night":
		"EkosLive website, Ekos dashboard. Title of a group of images: those of the night before.",
	"dashboard.images.night_of":
		"EkosLive website, Ekos dashboard. Title of a group of images. {0} is the evening's date, such as \"Sun, Dec 14\".",
	"dashboard.images.date_unknown":
		"EkosLive website, Ekos dashboard. Title of a group of images whose date is not known.",
	"dashboard.images.no_target":
		"EkosLive website, Ekos dashboard. Title of a group of images whose target is not known.",
	"dashboard.images.no_filter":
		"EkosLive website, Ekos dashboard. Title of a group of images taken without a filter in front of the camera.",
	"dashboard.images.no_frame":
		"EkosLive website, Ekos dashboard. Title of a group of images whose kind (Light, Dark ...) is not known.",
	"dashboard.images.no_exposure":
		"EkosLive website, Ekos dashboard. Title of a group of images whose exposure time is not known.",
	"dashboard.sky.loading":
		"EkosLive website, Ekos dashboard. While the sky map opens.",
	"dashboard.sky.center":
		"EkosLive website, Ekos dashboard. Accessible name of the coordinates in the sky map's corner.",
	"dashboard.sky.not_found":
		"EkosLive website, Ekos dashboard. After a search on the sky map. {0} is what was typed.",
	"dashboard.sky.zoom_in":
		"EkosLive website, Ekos dashboard. Button of the sky map.",
	"dashboard.sky.zoom_out":
		"EkosLive website, Ekos dashboard. Button of the sky map.",
	"dashboard.sky.follow_mount":
		"EkosLive website, Ekos dashboard. Button of the sky map: keeps the view where the telescope points.",
	"dashboard.sky.slew_here":
		"EkosLive website, Ekos dashboard. Button: moves the telescope to the object chosen on the sky map.",
	"dashboard.sky.stop_mount":
		"EkosLive website, Ekos dashboard. Button of the sky map: stops the telescope's movement.",
	"dashboard.sky.alt_az":
		"EkosLive website, Ekos dashboard. Tooltip of a toggle: on, the horizon is level; off, celestial north is up.",
	"dashboard.sky.atmosphere_toggle":
		"EkosLive website, Ekos dashboard. Tooltip of a toggle of the sky map.",
	"dashboard.sky.layers":
		"EkosLive website, Ekos dashboard. Title of the panel that chooses what the sky map draws.",
	"dashboard.sky.mount_controls":
		"EkosLive website, Ekos dashboard. Button and title of the panel that moves the telescope from the sky map.",
	"dashboard.sky.framing":
		"EkosLive website, Ekos dashboard. Button and title of the panel that places the camera's frame on the sky.",
	"dashboard.sky.mosaic":
		"EkosLive website, Ekos dashboard. Button and title of the panel that plans one large picture from several photos side by side.",
	"dashboard.sky.push_to":
		"EkosLive website, Ekos dashboard. Button and title of the panel that guides a telescope moved by hand to its target. Push-to is the usual word for it.",
	"dashboard.sky.horizon":
		"EkosLive website, Ekos dashboard. Button and title of the panel with the user's own horizon (trees, walls), and the name of that layer.",
	"dashboard.sky.projection":
		"EkosLive website, Ekos dashboard. Label of the menu with the ways the round sky is drawn flat.",
	"dashboard.projections.lambert":
		"EkosLive website, Ekos dashboard. Map projection, as KStars names it (View › Projection).",
	"dashboard.projections.equidistant":
		"EkosLive website, Ekos dashboard. Map projection, as KStars names it (View › Projection).",
	"dashboard.projections.orthographic":
		"EkosLive website, Ekos dashboard. Map projection, as KStars names it (View › Projection).",
	"dashboard.projections.stereographic":
		"EkosLive website, Ekos dashboard. Map projection, as KStars names it (View › Projection).",
	"dashboard.projections.gnomonic":
		"EkosLive website, Ekos dashboard. Map projection, as KStars names it (View › Projection).",
	"dashboard.layers.deep_sky":
		"EkosLive website, Ekos dashboard. What the sky map draws: galaxies, nebulae, clusters.",
	"dashboard.layers.solar_system":
		"EkosLive website, Ekos dashboard. What the sky map draws.",
	"dashboard.layers.milky_way":
		"EkosLive website, Ekos dashboard. What the sky map draws.",
	"dashboard.layers.constellations":
		"EkosLive website, Ekos dashboard. What the sky map draws.",
	"dashboard.layers.labels":
		"EkosLive website, Ekos dashboard. What the sky map draws: the objects' names.",
	"dashboard.layers.grid":
		"EkosLive website, Ekos dashboard. What the sky map draws.",
	"dashboard.layers.meridian":
		"EkosLive website, Ekos dashboard. What the sky map draws: the line from north to south through the point overhead.",
	"dashboard.layers.ecliptic":
		"EkosLive website, Ekos dashboard. What the sky map draws: the Sun's path.",
	"dashboard.layers.ground":
		"EkosLive website, Ekos dashboard. What the sky map draws: the land below the horizon.",
	"dashboard.layers.atmosphere":
		"EkosLive website, Ekos dashboard. What the sky map draws: daylight and twilight.",
	"dashboard.layers.survey":
		"EkosLive website, Ekos dashboard. What the sky map draws: real photos of the sky. DSS is the Digitized Sky Survey's short name.",
	"dashboard.layers.dome":
		"EkosLive website, Ekos dashboard. What the sky map draws: the opening of the observatory's dome.",
	"dashboard.layers.night_vision":
		"EkosLive website, Ekos dashboard. Toggle: the sky map in red, which keeps the eyes used to the dark.",
	"dashboard.object.ra_j2000":
		"EkosLive website, Ekos dashboard. Coordinate of an object chosen on the sky map: right ascension for the year 2000.",
	"dashboard.object.de_j2000":
		"EkosLive website, Ekos dashboard. Coordinate of an object chosen on the sky map: declination for the year 2000.",
	"dashboard.object.ra_now":
		"EkosLive website, Ekos dashboard. Right ascension for today's date.",
	"dashboard.object.de_now":
		"EkosLive website, Ekos dashboard. Declination for today's date.",
	"dashboard.object.hour_angle":
		"EkosLive website, Ekos dashboard. How far an object is past the meridian.",
	"dashboard.object.zenith":
		"EkosLive website, Ekos dashboard. How far an object is from the point overhead.",
	"dashboard.object.below_horizon":
		"EkosLive website, Ekos dashboard. Warning on an object that is not up.",
	"dashboard.object.go":
		"EkosLive website, Ekos dashboard. Button of an object chosen on the sky map: moves the telescope to it. Very short.",
	"dashboard.object.go_title":
		"EkosLive website, Ekos dashboard. Tooltip of object.go. To slew is to move the telescope; plate solving measures where it points.",
	"dashboard.object.slew_title":
		"EkosLive website, Ekos dashboard. Tooltip of the Slew button of an object chosen on the sky map.",
	"dashboard.object.sync_title":
		"EkosLive website, Ekos dashboard. Tooltip of the Sync button: the telescope does not move, only its idea of where it points changes.",
	"dashboard.object.schedule_title":
		"EkosLive website, Ekos dashboard. Tooltip of the Schedule button of an object chosen on the sky map.",
	"dashboard.object.close":
		"EkosLive website, Ekos dashboard. Accessible name of the X on the panel of the object chosen on the sky map.",
	"dashboard.object.slewing":
		"EkosLive website, Ekos dashboard. State after object.go: the telescope is moving.",
	"dashboard.object.solving":
		"EkosLive website, Ekos dashboard. State after object.go: measuring where the telescope points.",
	"dashboard.object.on_target":
		"EkosLive website, Ekos dashboard. State after object.go: finished well.",
	"dashboard.object.failed":
		"EkosLive website, Ekos dashboard. State after object.go: it was stopped or went wrong.",
	"dashboard.framing.hint":
		"EkosLive website, Ekos dashboard. In the Framing panel of the sky map.",
	"dashboard.framing.no_frame":
		"EkosLive website, Ekos dashboard. In the Framing panel while no field of view (FOV) is chosen. Targets is another page, FOV a menu there.",
	"dashboard.framing.rotation":
		"EkosLive website, Ekos dashboard. Slider: how far the camera should be turned, in degrees.",
	"dashboard.framing.current_rotation":
		"EkosLive website, Ekos dashboard. How far the camera is turned now.",
	"dashboard.framing.start":
		"EkosLive website, Ekos dashboard. Button: moves the telescope to the frame and turns the camera.",
	"dashboard.framing.target":
		"EkosLive website, Ekos dashboard. Label of the coordinates of the frame's center.",
	"dashboard.framing.use":
		"EkosLive website, Ekos dashboard. Button when planning photos on somebody else's telescope: keeps this framing for the plan.",
	"dashboard.mosaic.scheduler_busy":
		"EkosLive website, Ekos dashboard. In the Mosaic panel of the sky map while the Scheduler runs.",
	"dashboard.mosaic.no_frame":
		"EkosLive website, Ekos dashboard. In the Mosaic panel while no field of view (FOV) is chosen. Targets is another page, FOV a menu there.",
	"dashboard.push_to.hint":
		"EkosLive website, Ekos dashboard. In the Push-to panel of the sky map. Ekos measures from photos where the telescope points.",
	"dashboard.push_to.start":
		"EkosLive website, Ekos dashboard. Button of the Push-to panel.",
	"dashboard.push_to.stop":
		"EkosLive website, Ekos dashboard. Button of the Push-to panel.",
	"dashboard.push_to.delay":
		"EkosLive website, Ekos dashboard. Tooltip of a number field of the Push-to panel. To solve is to measure from a photo where the telescope points.",
	"dashboard.push_to.target_view":
		"EkosLive website, Ekos dashboard. Button of the Push-to panel.",
	"dashboard.push_to.target_chosen":
		"EkosLive website, Ekos dashboard. Button of the Push-to panel: the object chosen on the sky map.",
	"dashboard.push_to.target_set":
		"EkosLive website, Ekos dashboard. In the Push-to panel. {0} is the target's name or coordinates.",
	"dashboard.push_to.solves":
		"EkosLive website, Ekos dashboard. Tooltip: how many times ({0}) Ekos measured where the telescope points.",
	"dashboard.push_to.next":
		"EkosLive website, Ekos dashboard. Accessible name of the bar that fills until the next measurement. {0} is seconds.",
	"dashboard.push_to.graph":
		"EkosLive website, Ekos dashboard. Accessible name of a small target-like graph.",
	"dashboard.push_to.total":
		"EkosLive website, Ekos dashboard. How far the target is. {0} is an angle such as 12.5′.",
	"dashboard.horizon_picking":
		"EkosLive website, Ekos dashboard. On the sky map while the user's own horizon is drawn point by point. {0} is how many points there are.",
	"general.unknown":
		"Shown where a value is not known, such as an equipment type, a country or an INDI driver.",
	"general.enabled":
		"One side of an Enabled/Disabled switch (Device › Logging). One word.",
	"general.disabled":
		"The other side of the Enabled/Disabled switch, see general.enabled. One word.",
	"general.default":
		"The ordinary choice in a list, such as the default Wi-Fi channel or color scheme.",
	"general.not_set":
		"Shown where nothing has been chosen yet, such as an empty file path or an unanswered field.",
	"general.error_message":
		"A short error message. {0} is the technical reason, usually in English.",
	"general.try_again_later":
		"Message when a request failed for an unknown reason.",
	"general.something_wrong":
		"Stella's answer when a request failed.",
	"general.press_enter_to_save":
		"Hint under the device name field: the keyboard's Enter key saves it.",
	"general.new_profile":
		"Last row of the equipment profile list: creates a new profile.",
	"general.length":
		"Length of a piece of equipment, before \"(mm)\". One word.",
	"general.serial":
		"Two uses, both short: the serial (USB cable) connection mode of a device, and a USB device's serial number.",
	"general.port":
		"A device's port: the USB serial port or the network port. One word.",
	"general.auxiliary":
		"A device or camera with an extra role, besides the main and guide ones. One word.",
	"validations.passwords_do_not_match":
		"Error when the two typed passwords differ.",
	"validations.password_requirements":
		"Error when a new password misses one of the listed rules (length, uppercase letter, number ...).",
	"validations.password_set_failed":
		"Error when saving the new EkosLive password failed.",
	"notifications.error_occurred":
		"Message when a cloud backup could not start.",
	"notifications.upload_error":
		"Message when sending a backup to the cloud failed.",
	"notifications.restore_failed":
		"Title of the message when restoring a backup failed.",
	"notifications.restore_failed_body":
		"Text under notifications.restore_failed when the device gave no reason.",
	"notifications.image_saved":
		"Message after a camera image was saved to the phone's photos.",
	"notifications.image_save_failed":
		"Message when a camera image could not be saved to the phone. {0} is the technical reason.",
	"achievements.explorer":
		"Description of the achievement achievements.complete_tour_guide.",
	"about.copyright_title":
		"Heading of a folded section on the About page with the copyright text.",
	"stella.executing":
		"Button text while Stella carries out a request.",
	"stella.command_done":
		"Stella's message after a command succeeded.",
	"stella.command_failed":
		"Stella's message after a command failed.",
	"stella.request_failed":
		"Message when Stella's server gave an error. {0} is the technical reason, in English.",
	"stella.executing_scheduler":
		"Message when Stella starts the Ekos Scheduler (Planificateur, Planer, Programadora ...).",
	"stella.recording_error":
		"Title of the message when a voice request could not be recorded.",
	"stella.recording_no_permission":
		"Text under stella.recording_error on an iPhone, where the microphone permission is the usual cause.",
	"stella.recording_failed":
		"Text under stella.recording_error on Android.",
	"stella.recording_stop_failed":
		"Text under stella.recording_error when stopping gave an error but the recording did stop.",
	"stella.audio_upload_failed":
		"Message when the recorded voice could not be sent to Stella.",
	"connect.sign_in_with":
		"Sign-in button. {0} is a company or product name: StellarMate, Google, Apple or EkosLive.",
	"connect.or":
		"Stands alone between two groups of sign-in buttons. One word in capitals.",
	"connect.no_skip":
		"Button that skips setting an EkosLive password.",
	"connect.select_devices":
		"Heading above the list of drivers when making an equipment profile.",
	"connect.imaging_camera":
		"Label before three buttons: Primary, Guide, Auxiliary.",
	"connect.camera_permission.required":
		"Shown when the camera cannot be used to scan the QR code on a StellarMate.",
	"connect.camera_permission.enable":
		"Smaller text under connect.camera_permission.required.",
	"connect.camera_permission.requesting":
		"Shown while the phone asks for the camera permission.",
	"connect.camera_permission.starting":
		"Shown while the phone's camera starts.",
	"connect.camera_permission.failed":
		"Shown when the phone's camera did not start.",
	"connect.last_scanned":
		"Label above the text of the QR code read last.",
	"connect.pause_scan":
		"Button that pauses the QR code scanner. One word.",
	"connect.profile_manager.families_found":
		"Result of a driver search. {0} is a number of driver families.",
	"connect.profile_manager.delete_confirm":
		"Question before deleting an equipment profile. {0} is the profile's name.",
	"connect.profile_manager.unnamed":
		"Error when saving an equipment profile without a name.",
	"connect.profile_manager.name_exists":
		"Error when another equipment profile already has the typed name.",
	"connect.profile_manager.name_example":
		"Example shown in the empty profile name field.",
	"connect.profile_manager.devices_found":
		"Result of a search among a profile's devices. {0} is a number.",
	"connect.profile_manager.no_drivers_matching":
		"Shown when a driver search found nothing. {0} is the typed text.",
	"connect.profile_manager.no_drivers":
		"Shown when the driver list is empty.",
	"connect.profile_manager.driver_search":
		"Placeholder of the driver search field.",
	"connect.profile_manager.tap_driver":
		"Hint above the driver list.",
	"connect.profile_manager.no_devices":
		"Shown in a profile without devices; the driver list is on the left.",
	"connect.profile_manager.system_drivers":
		"Option of connect.profile_manager.driver_source: the INDI drivers installed with the system.",
	"connect.profile_manager.driver_source":
		"Label of a list that chooses which installation the INDI drivers come from.",
	"connect.port_selector.in_use_by":
		"Under a serial port another device already uses. {0} is that device's name.",
	"connect.port_selector.pick_another":
		"Warning when the chosen serial port is taken. {0} is the other device's name.",
	"connect.port_selector.baud_rate":
		"Label of the serial connection speed.",
	"connect.port_selector.host_placeholder":
		"Placeholder of a device's network address field.",
	"connect.port_selector.select_serial_port":
		"Title of the list of serial ports.",
	"connect.port_selector.search_ports":
		"Placeholder of the search field in the serial port list.",
	"hardware.vendor_id":
		"Detail of a USB device: the maker's number.",
	"hardware.product_id":
		"Detail of a USB device: the product's number.",
	"hardware.bus_number":
		"Detail of a USB device: which USB bus it is on. Very short.",
	"hardware.device_number":
		"Detail of a USB device: its number on the USB bus. Very short.",
	"hardware.product":
		"Detail of a USB device: the product's name.",
	"hardware.family":
		"Detail of a USB device: the group its INDI driver belongs to, such as CCDs or Focusers.",
	"hardware.interface_class":
		"Detail of a USB device: the USB interface class number.",
	"hardware.vendor_id_encoded":
		"Detail of a USB device: the maker's name as the system encodes it.",
	"hardware.storage_device":
		"Detail of a USB stick or disk: its system name.",
	"hardware.storage_size":
		"Detail of a USB stick or disk: its size.",
	"controller.port_name":
		"Name of a 12V power output until the user renames it. {0} is its number. Short.",
	"controller.gadget":
		"Name of the variable voltage output until the user renames it: any small device can be connected. One word.",
	"controller.voltage_warning":
		"Warning after raising the over-voltage limit.",
	"controller.over_voltage":
		"Message when an output cannot be turned on because the supply voltage is too high.",
	"settings.theme":
		"Label of the app's color theme setting: settings.theme_dark or targets.night (red, for dark adaptation).",
	"settings.theme_dark":
		"Option of settings.theme: the ordinary dark theme. Very short.",
	"settings.scheme_classic":
		"One of the sky map's color schemes in KStars. The others are Star Chart, Night and Default.",
	"settings.scheme_chart":
		"One of the sky map's color schemes in KStars: black stars on white, as a printed star chart.",
	"settings.current_plan":
		"Label before the user's EkosLive plan.",
	"settings.plan_free":
		"The EkosLive plan that costs nothing.",
	"settings.plan_yearly":
		"An EkosLive plan paid by the year. {0} is Pro or Ultimate.",
	"settings.plan_monthly":
		"An EkosLive plan paid by the month. {0} is Pro or Ultimate.",
	"settings.account":
		"Heading of the settings about the user's account.",
	"skymap.import_failed":
		"Error when a horizon file could not be read. {0} is the reason.",
	"skymap.comets_failed":
		"Error when the comet list could not be downloaded. {0} is the reason.",
	"skymap.object_locked":
		"Hint over the sky map while it follows an object.",
	"targets.favorites":
		"Name of the built-in list of favorite targets.",
	"targets.my_searches":
		"Name of the built-in list of targets the user searched for.",
	"targets.search_example":
		"Placeholder of the target search field, with an example object name.",
	"targets.hours":
		"A number of hours beside a slider. {0} is the number.",
	"targets.add_object_to":
		"Title of the list of target lists. {0} is an object's name, such as M 31.",
	"cloud.item_count":
		"Under a folder in the gallery. {0} is how many files and folders it holds.",
	"cloud.ser_failed":
		"Error when a SER video cannot be played. SER is a file format.",
	"postprocessing.strength":
		"Label of a slider from 0 to 1: how strongly a processing step works.",
	"postprocessing.max_magnitude":
		"Label of a slider: the faintest catalog star used for color calibration.",
	"postprocessing.match_radius":
		"Label of a slider: how close a detected star must be to a catalog star, in arcseconds (\").",
	"postprocessing.amount":
		"Label of a slider from 0 to 1: how much noise is removed.",
	"postprocessing.chroma_denoise":
		"Label of a slider: how much color noise is removed.",
	"postprocessing.denoise_hard":
		"Option of the denoise method (hard thresholding). One word.",
	"postprocessing.denoise_soft":
		"Option of the denoise method (soft thresholding). One word.",
	"postprocessing.rejection_method":
		"Label over the buttons that choose how outlier pixels are rejected while stacking.",
	"postprocessing.low_sigma":
		"Label of a slider: rejection limit below the median, in sigma.",
	"postprocessing.high_sigma":
		"Label of a slider: rejection limit above the median, in sigma.",
	"postprocessing.weighting":
		"Label over the buttons that choose how much each frame counts in the stack.",
	"postprocessing.weight_equal":
		"Option of postprocessing.weighting: every frame counts the same. One short word.",
	"postprocessing.weight_stars":
		"Option of postprocessing.weighting: by the number of stars found. One short word.",
	"postprocessing.method_mean":
		"Option of postprocessing.rejection_method: the plain average. One short word.",
	"postprocessing.align_solve":
		"Option for aligning frames by plate solving. One short word.",
	"postprocessing.mean_description":
		"Explains the \"mean\" stacking method. A \"sub\" is one of the frames being stacked.",
	"postprocessing.rej_description":
		"Explains the \"rej\" (sigma clipping) stacking method.",
	"postprocessing.windsor_description":
		"Explains the \"windsor\" (winsorized sigma clipping) stacking method.",
	"postprocessing.imagemm_description":
		"Explains the \"imagemm\" stacking method.",
	"postprocessing.equal_description":
		"Explains postprocessing.weight_equal.",
	"postprocessing.hfr_description":
		"Explains weighting by HFR, the size of the stars.",
	"postprocessing.numstars_description":
		"Explains postprocessing.weight_stars.",
	"postprocessing.hot_pixels_description":
		"Under the switch postprocessing.stack_hot_pixels.",
	"postprocessing.cold_pixels_description":
		"Under the switch postprocessing.stack_cold_pixels, beside postprocessing.hot_pixels_description.",
	"postprocessing.align_reference":
		"Label over the file that all frames are aligned to.",
	"postprocessing.autostretch":
		"Heading of the automatic brightness stretch settings.",
	"postprocessing.clipping":
		"Label of a slider: how much of the shadows the autostretch cuts off.",
	"postprocessing.curve":
		"The brightness curve of the stretch step. Also a button, so one word.",
	"postprocessing.curve_hint":
		"How to use the curve editor; one line of small text.",
	"postprocessing.operation_failed":
		"Error when a processing step failed and gave no reason.",
	"postprocessing.unknown_error":
		"Stands inside a message, as {1} of postprocessing.step_failed_body, when no reason was given. Lower case.",
	"ekos.histogram.shadows":
		"Label of the black point of the image histogram. One word.",
	"ekos.histogram.midtones":
		"Label of the middle point of the image histogram. One word.",
	"ekos.histogram.highlights":
		"Label of the white point of the image histogram. One word.",
	"ekos.collapse_dome.light_intensity":
		"Label of the light panel's brightness.",
	"ekos.collapse_dome.unparking":
		"State of the dome: leaving its park position. One word.",
	"ekos.collapse_dome.unparked":
		"State of the dome: not parked, ready to move. One word.",
	"ekos.collapse_dome.shutter_opening":
		"State of the dome's shutter while it opens. One word.",
	"ekos.collapse_dome.shutter_closing":
		"State of the dome's shutter while it closes. One word.",
	"ekos.collapse_dome.shutter_open":
		"State of the dome's shutter: it is open. One word, not the command.",
	"ekos.collapse_dome.shutter_closed":
		"State of the dome's shutter: it is closed. One word, not the command.",
	"ekos.collapse_align.mount_model.model_section":
		"Heading over the mount model's points and training.",
	"ekos.collapse_align.mount_model.nearest":
		"Name of a mount model method that uses the closest sync point.",
	"ekos.collapse_align.mount_model.nearest_hint":
		"Small text under ekos.collapse_align.mount_model.nearest.",
	"ekos.collapse_align.mount_model.svd_hint":
		"Small text under the mount model method SVD.",
	"ekos.collapse_align.mount_model.inbuilt":
		"Name of the mount model method built into the driver.",
	"ekos.collapse_align.mount_model.inbuilt_hint":
		"Small text under ekos.collapse_align.mount_model.inbuilt.",
	"ekos.collapse_align.mount_model.spk_hint":
		"Small text under the mount model method SPK: for many points spread over the sky.",
	"ekos.collapse_align.mount_model.point_of":
		"Progress of building the mount model. {0} is the current point, {1} how many there are.",
	"ekos.collapse_align.mount_model.slewing_to":
		"The mount moves to the next model point. {0} is its name, {1} its right ascension, {2} its declination.",
	"ekos.collapse_align.mount_model.min_altitude":
		"Label of the lowest altitude for model points, in degrees.",
	"ekos.collapse_align.manualRotator.rotate_right":
		"Instruction for turning the camera by hand, clockwise.",
	"ekos.collapse_align.manualRotator.rotate_left":
		"Instruction for turning the camera by hand, counterclockwise.",
	"ekos.polar_aligner.first":
		"In a small round stage mark: the first capture or rotation. At most 3 characters.",
	"ekos.polar_aligner.second":
		"In a small round stage mark: the second capture or rotation. At most 3 characters.",
	"ekos.polar_aligner.third":
		"In a small round stage mark: the third capture. At most 3 characters.",
	"ekos.capture_limits.guide_limits":
		"Title of a Capture settings tab: when to stop because of poor guiding.",
	"ekos.capture_limits.focus_limits":
		"Title of a Capture settings tab: when to focus again.",
	"ekos.capture_limits.last_autofocus":
		"Option for the reference star size (HFR): the one measured by the last autofocus.",
	"ekos.capture_limits.fixed":
		"Option for the reference star size (HFR): a fixed value typed by the user.",
	"ekos.capture_limits.median_measure":
		"Option for the reference star size (HFR): the median of the measured frames.",
	"ekos.capture_file.exp_short":
		"Checkbox: the exposure as a bare number in the file name, beside general.exposure (with its unit). Very short.",
	"ekos.capture_file.datetime":
		"Checkbox: put the date and time in the file name.",
	"ekos.livestacking.average":
		"Option of the stacking method: a plain average.",
	"ekos.livestacking.winsorized":
		"Option of the stacking method: winsorized sigma clipping. SC stands for sigma clipping. Short.",
	"ekos.livestacking.weight_stars":
		"Option of ekos.livestacking.weight: by the number of stars found.",
	"ekos.livestacking.downscale":
		"Label of a list: make the frames smaller before stacking (2x2, 3x3 ...).",
	"ekos.livestacking.weight":
		"Label of a list: how much each frame counts in the stack.",
	"ekos.livestacking.masters":
		"Button that opens the choice of master dark and master flat files. One word.",
	"ekos.livestacking.aborted_target":
		"Message: live stacking stopped because the target changed.",
	"ekos.livestacking.restarted_for":
		"Message: live stacking started again. {0} is the target, the filter or both, or ekos.livestacking.new_job.",
	"ekos.livestacking.new_job":
		"Used as {0} of ekos.livestacking.restarted_for when the job has no target or filter name.",
	"ekos.capture_presets.preset_name":
		"Placeholder of the name field when saving a capture preset.",
	"ekos.recording.brightness":
		"Label of a video camera control.",
	"ekos.recording.gamma":
		"Label of a video camera control.",
	"ekos.collapse_focus.advisor_update":
		"Focus Advisor step; its text is ekos.collapse_focus.update_parameters.",
	"ekos.collapse_focus.advisor_find_stars":
		"Focus Advisor step; its text is ekos.collapse_focus.find_stars.",
	"ekos.collapse_focus.advisor_coarse":
		"Focus Advisor step; its text is ekos.collapse_focus.coarse_adjustment.",
	"ekos.collapse_focus.advisor_fine":
		"Focus Advisor step; its text is ekos.collapse_focus.fine_adjustment.",
	"ekos.collapse_guide.dither_by":
		"Before a number of pixels: how far dithering moves the mount.",
	"ekos.collapse_guide.ai_guiding":
		"Title of a Guide settings tab: guiding that learns the mount's errors. Short.",
	"device.unexpected_error":
		"Message when changing a license failed for an unknown reason.",
	"device.confirm_release_serial_title":
		"Title of the question device.confirm_release_serial: frees a license from this device.",
	"device.no_log_files":
		"Shown when the app has not written any log.",
	"device.no_change_logs":
		"Shown when there are no release notes.",
	"device.app_logs":
		"Title of the page that lists the app's own log files.",
	"device.dslr_logs":
		"Row and page title: log files about a DSLR camera.",
	"device.monitor_display":
		"Row that chooses which monitor output the device uses.",
	"device.network_benchmark":
		"Title of the network speed test page.",
	"device.direct":
		"One side of a switch, beside Auto: an Ethernet cable straight between the device and a computer. One word.",
	"device.fetching":
		"Shown while a value is read from the device.",
	"device.detector":
		"Name of a kind of INDI driver in the list of log switches: a radio or spectrum detector.",
	"device.install.error_title":
		"Title of messages when installing a KStars version failed.",
	"device.install.timeout":
		"The installation did not finish in time.",
	"device.install.tracking_failed":
		"The app lost sight of the installation's progress.",
	"device.install.setup_failed":
		"Installed, but the new version could not be made the active one.",
	"device.install.start_failed":
		"The installation did not start.",
	"device.install.failed":
		"The installation failed.",
	"device.system_update.downloaded":
		"Title: a StellarMate OS update is on the device.",
	"device.system_update.downloaded_body":
		"Text under device.system_update.downloaded.",
	"device.system_update.restart_now":
		"Button that restarts the StellarMate device at once.",
	"device.system_update.reboot_failed":
		"Title: the device did not restart.",
	"device.system_update.reboot_failed_body":
		"Text under device.system_update.reboot_failed.",
	"device.system_update.download_failed":
		"Title: the update was not downloaded.",
	"device.system_update.download_failed_body":
		"Text under device.system_update.download_failed.",
	"device.system_update.starting_download":
		"Shown under the progress bar until the first progress arrives.",
	"device.system_update.current_version":
		"Label over a version number, in capitals. Short.",
	"device.system_update.new_version":
		"Label over a version number, in capitals. Short.",
	"device.system_update.previous_version":
		"Label over a version number, in capitals. Short.",
	"device.system_update.whats_new":
		"Heading over the list of changes in an update.",
	"device.system_update.ready":
		"Notice: the update still needs a restart.",
	"device.system_update.downloading":
		"Button text while an update downloads.",
	"device.system_update.download_install":
		"Button that downloads and installs an update.",
	"device.rollback.ready":
		"Title: the previous StellarMate OS version is ready to be used after a restart.",
	"device.rollback.ready_body":
		"Text under device.rollback.ready.",
	"device.rollback.failed":
		"Title: going back to the previous version failed.",
	"device.rollback.failed_body":
		"Text under device.rollback.failed.",
	"device.rollback.checking":
		"Shown while the device looks for an older version.",
	"device.rollback.changes_removed":
		"Heading over changes the user will lose. {0} is the current version number.",
	"device.rollback.changes_target":
		"Heading over the changes of the version the user goes back to. {0} is its number.",
	"device.rollback.no_changes":
		"Shown when neither version has release notes.",
	"device.rollback.restart_required":
		"Notice: switching versions still needs a restart.",
	"device.rollback.preparing":
		"Button text while the previous version is prepared.",
	"device.rollback.prepare":
		"Button that prepares going back to the previous version.",
	"device.rollback.none":
		"Shown when there is no older version to go back to.",
	"social.comment.post_failed":
		"Error when a comment could not be sent.",
	"social.comment.delete_confirm":
		"Question before deleting the user's own comment.",
	"social.comment.delete_failed":
		"Error when a comment could not be deleted.",
	"social.comment.write":
		"Placeholder of the comment field under a post.",
	"social.report_abuse.select_reason":
		"Placeholder of the list of reasons for a report.",
	"social.report_abuse.details_placeholder":
		"Placeholder of the free text field of a report.",
	"community.feed":
		"Community menu item: the list of everyone's posts. One word, about 12 characters.",
	"community.leaderboards.menu":
		"Community menu item: the rankings. One word, about 12 characters.",
	"community.anonymous":
		"Shown instead of a user's name when there is none.",
	"community.unknown_user":
		"Author of a post whose account is not known.",
	"community.no_name":
		"Shown instead of the user's own name when it is not set.",
	"community.sign_in_required":
		"Error when something needs a signed-in user.",
	"community.action_failed":
		"Error when following, blocking or a similar action failed.",
	"community.select_image_failed":
		"Error when a picture could not be taken from the phone.",
	"community.upload_failed":
		"Title of the message when an upload failed.",
	"community.post_view.not_found":
		"Shown when a post no longer exists.",
	"community.post_view.unavailable":
		"Shown in place of a post whose data is broken.",
	"community.post_view.engagement":
		"Heading over the likes, comments and bookmarks of a post.",
	"community.post_view.like":
		"Button: like a post. One word.",
	"community.post_view.liked":
		"The like button after it was pressed. One word.",
	"community.post_view.bookmark":
		"Button: save a post to find it again. One word.",
	"community.post_view.bookmarked":
		"The bookmark button after it was pressed. One word.",
	"community.post_view.equipment_profile":
		"Button that opens the list of equipment used for a photo.",
	"community.post_view.delete_confirm":
		"Question before deleting the user's own post.",
	"community.post_view.delete_failed":
		"Error when a post could not be deleted.",
	"community.post_view.edit_failed":
		"Error when the page that edits a post did not open.",
	"community.post_view.today":
		"Age of a post beside its author: written today. Short.",
	"community.post_view.days_ago":
		"Age of a post in days, as short as possible. {0} is a number.",
	"community.post_view.months_ago":
		"Age of a post in months, as short as possible. {0} is a number.",
	"community.post_view.years_ago":
		"Age of a post in years, as short as possible. {0} is a number.",
	"community.profile.update_avatar":
		"Title of the message with the choice of a new profile picture.",
	"community.profile.choose_option":
		"Text under community.profile.update_avatar.",
	"community.profile.from_library":
		"Button: take the profile picture from the phone's photos.",
	"community.profile.avatar_failed":
		"Error when the new profile picture could not be sent.",
	"community.profile.update_failed":
		"Error when the profile could not be saved.",
	"community.profile.name_placeholder":
		"Placeholder of the full name field.",
	"community.profile.background_selected":
		"Shown after choosing a background picture that has no file name.",
	"community.profile.avatar_selected":
		"Shown after choosing a profile picture that has no file name.",
	"community.profile.my_posts":
		"Tab on the user's own profile. Short.",
	"community.profile.my_achievements":
		"Tab on the user's own profile. Short.",
	"community.profile.my_bookmarks":
		"Tab on the user's own profile: posts the user saved. Short.",
	"community.profile.no_achievements":
		"Shown when a user has no achievements.",
	"community.profile.no_saved_posts":
		"Shown when the user has saved no posts.",
	"community.upload.step_of":
		"Over the title of the page that makes a post. {0} is the current step, {1} how many there are.",
	"community.upload.image_failed":
		"Error when a photo could not be sent. {0} is the technical reason.",
	"community.upload.update_failed":
		"Error when changes to a post could not be saved.",
	"community.upload.tags_placeholder":
		"Placeholder of the tags field of a post.",
	"community.upload.select_filter":
		"Error when acquisition data has no filter.",
	"community.booking.hourly_rate":
		"What renting an observatory costs. {0} is the price of one hour, with its currency or in credits.",
	"community.rental.tab_rental":
		"Name of a tab in an observatory's settings: how it is rented out.",
	"community.rental.tab_jobs":
		"Name of a tab in an observatory's settings: photos the rig takes by itself for renters.",
	"community.rental.load_failed":
		"When these settings could not be read.",
	"community.rental.profile_title":
		"Title over the choice of the equipment profile renters get.",
	"community.rental.profile_about":
		"Under that title.",
	"community.rental.calendar_title":
		"Title over a calendar where the owner closes days.",
	"community.rental.calendar_about":
		"Under that title.",
	"community.rental.calendar_legend":
		"Under the calendar. Closed days are drawn with a line through them.",
	"community.rental.close_days":
		"Button. Renters can't ask for the picked days any more.",
	"community.rental.open_days":
		"Button. Renters can ask for the picked days again.",
	"community.rental.rules_title":
		"Title over the rules a booking has to follow.",
	"community.rental.hourly_price":
		"Name of a number the owner sets. $ is US dollars.",
	"community.rental.fewest_days":
		"Name of a number the owner sets.",
	"community.rental.most_days":
		"Name of a number the owner sets.",
	"community.rental.any_days":
		"In place of the most days, when the owner set none. Keep it very short.",
	"community.rental.fewest_hours":
		"Title over the choices 1, 2, 3 or the whole night.",
	"community.rental.auto_shutdown":
		"Name of a switch in the owner's booking rules.",
	"community.rental.auto_shutdown_about":
		"Under that switch. The shutdown steps are what the owner set in the rig's schedule, such as closing the roof. With the switch off, only the last sentence happens.",
	"community.rental.whole_night":
		"One of those choices: a renter takes the whole night.",
	"community.rental.guidelines_about":
		"Over the box where the owner writes rules for renters.",
	"community.rental.guidelines_formatted":
		"A warning. The text has bold words, headings or links that the app can't keep.",
	"community.rental.accept_jobs":
		"Name of a switch.",
	"community.rental.accept_about":
		"Under that switch.",
	"community.rental.job_rate":
		"Under that switch, once paying is possible. {0} is a price such as $20.00.",
	"community.rental.rig_title":
		"Title over what the rig says of itself.",
	"community.rental.rig_about":
		"Under that title.",
	"community.rental.sync":
		"Button: read the rig now.",
	"community.rental.synced_at":
		"{0} is a date and time.",
	"community.rental.not_synced":
		"In place of that date.",
	"community.rental.synced":
		"After reading the rig.",
	"community.rental.synced_partly":
		"After reading the rig, when something is still missing.",
	"community.rental.unknown":
		"In place of a value the rig has not told.",
	"community.rental.train_about":
		"Under the choice of the optical train.",
	"community.rental.gear":
		"Name of a value read from the rig.",
	"community.rental.view":
		"Name of a value read from the rig, such as 2.1° × 1.4°.",
	"community.rental.view_about":
		"Under it.",
	"community.rental.camera_values":
		"Name of a value read from the rig, such as Gain 100, Offset 50, -10°C.",
	"community.rental.camera_about":
		"Under it.",
	"community.rental.rotator_yes":
		"Under the line that says the rig has a rotator, a device that turns the camera.",
	"community.rental.rotator_no":
		"Under the line that says the rig has none.",
	"community.rental.camera_angle":
		"Name of a value read from the rig, in degrees.",
	"community.rental.angle_about":
		"Under it. A plate solve finds where the telescope points from a photo.",
	"community.rental.limits_title":
		"Title over the numbers that limit what renters may ask.",
	"community.rental.lim_minAltitude":
		"Name of a number, in degrees above the horizon.",
	"community.rental.lim_moonDistance":
		"Name of a number, in degrees.",
	"community.rental.lim_maxExposure":
		"Name of a number.",
	"community.rental.lim_maxHours":
		"Name of a number.",
	"community.rental.lim_maxTargets":
		"Name of a number.",
	"community.rental.lim_maxTiles":
		"Name of a number. A mosaic is one picture made of several parts.",
	"community.rental.filters_title":
		"Title over a list of the filters in the rig.",
	"community.rental.filters_about":
		"Under that title.",
	"community.rental.filters_none":
		"In place of the list.",
	"community.rental.type_choose":
		"In the choice of what a filter is, before anything is chosen.",
	"community.rental.type_other":
		"The last of the filter types: none of the others.",
	"community.rental.type_sure":
		"Under a filter whose type was found by its name.",
	"community.rental.type_likely":
		"Under a filter whose type is a guess. {0} is a type such as Luminance.",
	"community.rental.type_ask":
		"Under a filter whose type nobody knows.",
	"community.rental.calibration":
		"Name of a switch. Darks, flats and bias are photos that clean up the others.",
	"community.rental.calibration_about":
		"Under that switch.",
	"community.rental.unsaved":
		"Beside the Save button.",
	"community.rental.ready_title":
		"Title over a list of checks.",
	"community.rental.ready_about":
		"Under that title.",
	"community.rental.ready_sync":
		"In that list, before the rig was read.",
	"community.rental.location_yes":
		"A check that is fine: the observatory has a location.",
	"community.rental.location_no":
		"A check that is not fine. General is the name of a tab.",
	"community.rental.public_yes":
		"A check that is fine.",
	"community.rental.public_no":
		"A check that is not fine. General is the name of a tab.",
	"community.rental.approved_yes":
		"A check that is fine.",
	"community.rental.approved_no":
		"A check that is not fine yet.",
	"community.rental.photo_yes":
		"A check that is fine.",
	"community.rental.photo_no":
		"A check that is not fine. General is the name of a tab.",
	"community.rental.equipment_yes":
		"A check that is fine.",
	"community.rental.equipment_no":
		"A check that is not fine.",
	"community.rental.types_yes":
		"A check that is fine.",
	"community.rental.types_no":
		"A check that is not fine. {0} is a number.",
	"community.rental.online_yes":
		"A check that is fine.",
	"community.rental.online_no":
		"A check that is not fine.",
	"community.rental.startup_yes":
		"A check that is fine: the rig opens by itself.",
	"community.rental.startup_no":
		"A check that is not fine.",
	"community.rental.shutdown_yes":
		"A check that is fine: the rig closes by itself.",
	"community.rental.shutdown_no":
		"A check that is not fine.",
	"community.rental.test_title":
		"Title over a test of the rig.",
	"community.rental.test_about":
		"Under that title.",
	"community.rental.test_start":
		"Button.",
	"community.rental.test_stop":
		"Button.",
	"community.rental.test_ask_title":
		"Title of a question before the test starts.",
	"community.rental.test_ask":
		"The question before the test starts. The telescope moves by itself then, so people must be away from it.",
	"community.rental.test_starting":
		"The state of the test, before the rig says more.",
	"community.rental.test_done":
		"The end of the test.",
	"community.rental.test_part":
		"The end of the test. {0} and {1} are numbers.",
	"community.rental.test_failed":
		"The end of the test, when the rig gave no reason.",
	"community.equipment.types":
		"Title of the page with the kinds of equipment, such as cameras and mounts.",
	"community.equipment.search_title":
		"Title of the equipment search page.",
	"community.equipment.details_title":
		"Title of the window with the equipment used for a photo.",
	"community.equipment.incomplete":
		"Title of the message when a required field is missing.",
	"community.equipment.model_required":
		"Error: the name of the new device is empty.",
	"community.equipment.choose_type":
		"Placeholder and error of the list of equipment types.",
	"community.equipment.manufacturer_required":
		"Error: no manufacturer was chosen for the new device.",
	"community.equipment.link_invalid":
		"Error: the web address of the new device is not one. Keep http:// and https://.",
	"community.equipment.send_failed":
		"Error when a suggested device could not be sent.",
	"community.equipment.model_name":
		"Placeholder of the model name field.",
	"community.equipment.model_name_without":
		"Placeholder of the model name field. {0} is the manufacturer, which should not be typed again.",
	"community.equipment.specifications":
		"Heading over the technical data of a device.",
	"community.equipment.sensor":
		"Heading over the technical data of a camera's sensor.",
	"community.equipment.tags_placeholder":
		"Placeholder of the tags field.",
	"community.equipment.moderator_note":
		"Placeholder of the notes field; a moderator reads it before the device is published.",
	"community.equipment.manufacturer_name_required":
		"Error: the name of the new manufacturer is empty.",
	"community.equipment.type_required":
		"Error: a new manufacturer needs at least one kind of equipment.",
	"community.equipment.manufacturer_failed":
		"Error when a suggested manufacturer could not be sent.",
	"community.equipment.manufacturer_url":
		"Placeholder of the manufacturer's web address field.",
	"community.equipment.comma_separated":
		"Hint under a field that takes several values.",
	"community.equipment.searching":
		"Shown while a search runs.",
	"community.equipment.load_more":
		"Button under a list: shows more results.",
	"community.equipment.load_error":
		"Title when the equipment list could not be loaded.",
	"community.equipment.types_failed":
		"Error text. {0} is the technical reason.",
	"community.equipment.manufacturers_failed":
		"Error text. {0} is the technical reason.",
	"community.equipment.models_failed":
		"Error text. {0} is the technical reason.",
	"community.equipment.types_offline":
		"Error on the form that suggests a device.",
	"community.equipment.force_refresh":
		"Button that loads the list again from the server.",
	"community.equipment.from_cache":
		"Shown when the results were saved on the phone earlier.",
	"community.equipment.min_characters":
		"Hint while the search text is too short.",
	"community.equipment.none_for":
		"Shown when a search found nothing. {0} is the typed text.",
	"community.equipment.filter_manufacturers":
		"Placeholder of a field that narrows the list.",
	"community.equipment.filter_models":
		"Placeholder of a field that narrows the list.",
	"community.equipment.view_website":
		"Link to a device's web page.",
	"community.equipment.center_wavelength":
		"Data of an optical filter: the middle of the light it lets through. {0} is in nanometers.",
	"community.observatory.settings.name_example":
		"Placeholder of the observatory's name field.",
	"community.observatory.settings.owner_example":
		"Placeholder of the owner field.",
	"community.observatory.settings.upload_images":
		"Button that adds pictures of the observatory.",
	"community.observatory.settings.uploading_images":
		"The same button while the pictures are sent.",
	"community.observatory.settings.location_info":
		"Heading over the coordinates.",
	"community.observatory.settings.update_location":
		"Button that opens the map to choose another location.",
	"community.observatory.settings.public_hint":
		"Under the switch social.public_directory.",
	"community.observatory.settings.share_location":
		"Switch: show where the observatory is.",
	"community.observatory.settings.share_location_hint":
		"Under community.observatory.settings.share_location.",
	"community.observatory.settings.notes":
		"Label of the free text about the observatory. One word.",
	"community.observatory.settings.notes_placeholder":
		"Placeholder of community.observatory.settings.notes.",
	"community.observatory.settings.deleting":
		"Button text while the observatory is deleted.",
	"community.observatory.settings.delete_confirm":
		"Question before deleting an observatory.",
	"community.observatory.settings.location_failed":
		"Error when the new location could not be saved.",
	"community.observatory.create.title":
		"Title and button: make a new observatory.",
	"community.observatory.create.failed":
		"Error when the observatory could not be made.",
	"community.observatory.create.tap_to_upload":
		"Button that adds a picture of the observatory.",
	"community.observatory.create.select_location":
		"Button that opens the map.",
	"community.observatory.create.creating":
		"Button text while the observatory is made.",
	"community.observatory.map.confirm_address":
		"Heading over the country and region found for the chosen place.",
	"community.observatory.map.map":
		"Button: show the ordinary map. One word, beside community.observatory.map.satellite.",
	"community.observatory.map.satellite":
		"Button: show satellite pictures on the map. One word.",
	"community.observatory.map.selected":
		"Name of the pin on the map.",
	"community.observatory.equipment.none_title":
		"Title of the notice in a profile without equipment.",
	"community.observatory.equipment.none_body":
		"Text under community.observatory.equipment.none_title.",
	"community.observatory.equipment.sync_needs":
		"What to do first. {0} is the name of the Add Device button.",
	"community.observatory.equipment.none_found":
		"Title of the message when a profile without equipment is synced.",
	"community.observatory.equipment.remove_confirm":
		"Question before taking a device out of a profile.",
	"community.observatory.equipment.remove_failed":
		"Error when a device could not be taken out of a profile.",
	"community.observatory.equipment.cannot_open":
		"Error when a page did not open.",
	"community.observatory.equipment.loading":
		"Shown while the equipment list is loaded.",
	"community.observatory.equipment.no_driver":
		"Warning in the table: this device has no INDI driver.",
	"community.observatory.profiles.loading":
		"Shown while the equipment profiles are loaded.",
	"community.observatory.profiles.none":
		"Shown when an observatory has no equipment profiles.",
	"community.observatory.profiles.name_placeholder":
		"Placeholder of the new profile's name field.",
	"community.observatory.profiles.delete_confirm":
		"Question before deleting an observatory's equipment profile.",
	"community.observatory.sync.title":
		"Title of the window that copies an observatory's equipment profile to KStars.",
	"community.observatory.sync.no_equipment":
		"Message: a profile needs equipment before it can be synced. \\n is a new line.",
	"community.observatory.sync.cannot":
		"Title of the message community.observatory.sync.cannot_body.",
	"community.observatory.sync.cannot_body":
		"Message: syncing now would empty the KStars profile. \\n is a new line.",
	"community.observatory.sync.clear_title":
		"Title of the message community.observatory.sync.clear_body.",
	"community.observatory.sync.clear_body":
		"Question before the KStars profile is emptied. {0} is a number, {1} the list of driver names. \\n is a new line.",
	"community.observatory.sync.existing":
		"Choice: put the equipment in a profile KStars already has.",
	"community.observatory.sync.existing_hint":
		"Text under community.observatory.sync.existing.",
	"community.observatory.sync.new":
		"Choice: make a new KStars profile.",
	"community.observatory.sync.new_hint":
		"Text under community.observatory.sync.new.",
	"community.observatory.sync.current_drivers":
		"Label over the drivers the KStars profile has now.",
	"community.observatory.sync.will_be_replaced":
		"Warning under community.observatory.sync.current_drivers.",
	"community.observatory.sync.equipment_drivers":
		"Heading over the table of devices and their INDI drivers.",
	"community.observatory.sync.create_and_sync":
		"Button: makes the new KStars profile and fills it. Short.",
	"community.observatory.sync.other_rig":
		"Alert under community.observatory.sync.cannot. {0} is the observatory's name.",
	"connect.quips.q1":
		"One of the jokes shown, one at a time, while the app connects to the device; \"...\" is added after it. Translate freely.",
	"connect.quips.q2":
		"A joke, see connect.quips.q1.",
	"connect.quips.q3":
		"A joke, see connect.quips.q1.",
	"connect.quips.q4":
		"A joke, see connect.quips.q1.",
	"connect.quips.q5":
		"A joke about Star Trek, see connect.quips.q1.",
	"connect.quips.q6":
		"A joke about Star Trek, see connect.quips.q1.",
	"connect.quips.q7":
		"A joke, see connect.quips.q1.",
	"connect.quips.q8":
		"A joke, see connect.quips.q1. \"Seeing\" is how steady the air is.",
	"connect.quips.q9":
		"A joke, see connect.quips.q1. APOD is NASA's Astronomy Picture of the Day.",
	"connect.quips.q10":
		"A joke about The Hitchhiker's Guide to the Galaxy, see connect.quips.q1.",
	"connect.quips.q11":
		"A joke, see connect.quips.q1.",
	"connect.quips.q12":
		"A joke, see connect.quips.q1.",
	"connect.quips.q13":
		"A joke, see connect.quips.q1.",
	"connect.quips.q14":
		"A joke, see connect.quips.q1.",
	"connect.quips.q15":
		"A joke, see connect.quips.q1.",
	"connect.quips.q16":
		"A joke about Star Trek, see connect.quips.q1.",
	"connect.quips.q17":
		"A joke, see connect.quips.q1.",
	"connect.quips.q18":
		"A joke, see connect.quips.q1.",
	"connect.quips.q19":
		"A joke about Star Trek's Borg, see connect.quips.q1.",
	"device.reset_desktop":
		"Button in the reset window: puts the device's desktop back to its original look. Short.",
	"device.regeneration.progress":
		"Beside a progress bar while EkosLive's data is built again. {0} is a percentage.",
	"device.regeneration.disconnecting":
		"First step of the EkosLive reset.",
	"device.regeneration.resetting":
		"A step of the EkosLive reset.",
	"device.regeneration.restarting":
		"A step of the EkosLive reset.",
	"device.regeneration.waiting":
		"A step of the EkosLive reset.",
	"device.regeneration.starting":
		"A step of the EkosLive reset.",
	"device.regeneration.complete":
		"Last step of the EkosLive reset.",
	"device.regeneration.timed_out":
		"Error at the end of the EkosLive reset.",
	"optical_train.reducer_barlow":
		"Name of a part of the optical train, over its field. Short.",
	"connect.driver_families.Telescopes":
		"Heading of a group of INDI drivers in the profile editor.",
	"connect.driver_families.CCDs":
		"Heading of a group of INDI drivers in the profile editor: cameras.",
	"connect.driver_families.Focusers":
		"Heading of a group of INDI drivers in the profile editor.",
	"connect.driver_families.Filter Wheels":
		"Heading of a group of INDI drivers in the profile editor.",
	"connect.driver_families.Domes":
		"Heading of a group of INDI drivers in the profile editor.",
	"connect.driver_families.Rotators":
		"Heading of a group of INDI drivers in the profile editor.",
	"ekos.livestacking.weight_equal":
		"Choice of the live stacking weight: every image counts the same. One word.",
	"postprocessing.align_none":
		"Choice of how images are aligned before stacking: not at all. Lower case, like postprocessing.align_solve beside it.",
	"notifications.upload_failed":
		"Message when the server could not store the backup sent to the cloud.",
	"notifications.upload_successful":
		"Message when the backup was stored in the cloud.",
	"stella.action_failed":
		"Stella could not do what was asked. Shown and SPOKEN aloud. Stella is a ship's computer with dry humour: this nods to HAL 9000 (\"I'm afraid I can't do that\"). Use the line as known from the film in your language if it has one. Keep the advice clear.",
	"stella.ekos_offline":
		"Stella's reply, shown and SPOKEN, when a command needs Ekos and it is not running. \"The bridge\" is a starship's bridge, a light joke: replace it if it does not work in your language.",
	"stella.camera_busy":
		"Stella's reply, shown and SPOKEN, when a preview is asked for while the camera is already capturing.",
	"stella.no_profile":
		"Stella's reply, shown and SPOKEN, when Ekos should start but no equipment profile is selected. The ship is a light joke.",
	"stella.no_dome":
		"Stella's reply, shown and SPOKEN, when the equipment has no observatory dome. \"Cloaked\" is the invisible ship of science fiction.",
	"stella.no_cap":
		"Stella's reply, shown and SPOKEN, when the equipment has no motorized dust cap.",
	"stella.dome_cannot_move":
		"Stella's reply, shown and SPOKEN, when the dome cannot be turned as asked: it does not support it, or no angle was understood.",
	"stella.no_shutter":
		"Stella's reply, shown and SPOKEN, when the dome has no shutter to open or close. The pod bay doors are from the film 2001: A Space Odyssey: use the words known from the film in your language if it has them.",
	"stella.stream_failed":
		"Stella's reply, shown and SPOKEN, when the live video of a planet did not start.",
	"stella.go_solve_action":
		"Stella's reply, shown and SPOKEN, when the telescope already points at the target and only a plate solve is started.",
	"stella.already_there":
		"Stella's reply, shown and SPOKEN, when asked to go to the target the telescope already points at. Nothing moves.",
	"stella.already_done":
		"Stella's reply, shown and SPOKEN, when there was nothing to do: the Scheduler already runs, or there are no jobs to delete.",
	"stella.navigating":
		"Stella's reply, shown and SPOKEN, when she opens a page of the app. \"Course laid in\" is what a starship's helm says.",
	"stella.done_engage":
		"One of three replies, picked at random, shown and SPOKEN when something was started (a slew, focusing, guiding ...). \"Engage!\" is Captain Picard's order: use the word of the dubbed Star Trek if there is one.",
	"stella.done_aye":
		"One of three replies, picked at random, shown and SPOKEN when a command was sent to the equipment. A crew member answering an order. Do not assume the user's gender.",
	"stella.done_stars":
		"One of three replies, picked at random, shown and SPOKEN when a command was sent to the equipment.",
	"stella.all_stop":
		"Stella's reply, shown and SPOKEN, when she was told to stop the mount at once. Calm and short, no joke beyond the ship's \"All stop\".",
	"stella.scheduler_running":
		"Stella's reply, shown and SPOKEN, when she is asked to delete all the Scheduler's jobs while the Scheduler is running or paused: nothing was deleted. Scheduler is the Ekos module that runs a night's imaging jobs. Short and clear.",
};

export default context;
