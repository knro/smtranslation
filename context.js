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
		"To the person who rents an observatory, on the booking page, above the pay_on_website button.",
	"community.booking.pay_owner":
		"To the observatory's owner, on the booking page, while the renter has not paid yet.",
	"community.booking.pay_on_website":
		"Button that opens the website ekoslive.com, where the renter pays.",
	"community.booking.open_website":
		"Button that opens this booking on the website ekoslive.com.",
	"community.booking.job_about_owner":
		"To the observatory's owner, on the page of a booking that is an imaging job.",
	"community.booking.job_about_renter":
		"To the renter, on the page of a booking that is an imaging job.",
	"community.booking.job_approve_on_website":
		"To the owner, in place of the Approve button's action, until they looked at the job in their schedule on the website.",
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
	"community.booking.survey_on_website":
		"Shown in place of the survey when it can only be answered on the website.",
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
};

export default context;
