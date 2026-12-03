/* Specialist clinic days, shown as a table on the patient guide (/patients/#clinic-days) and in the facts
   strip of each department page. The section only appears when this list has at least one entry.
   Edit here, then run "npm run build".

   The clinics and their days were confirmed by the hospital on 28 October 2026, and the immunisation and
   paediatric times on 29 October. Where no time was given, the clinic runs for 24 hours on its days, as
   the hospital asked.

   Fields: clinic, days (as patients should read them), department (a slug from data/departments.js),
   time, clinician (optional).
*/

const CLINICS = [
  { clinic: 'Antenatal clinic', days: 'Every day', time: '8:00 am – 5:00 pm', department: 'antenatal', showInOpeningHours: true },
  { clinic: 'Pregnancy and specialist ultrasound', days: 'Every day', time: '24 hours', department: 'ultrasound' },
  { clinic: 'Gynaecology clinic', days: 'Every day', time: '24 hours', department: 'obstetrics-gynaecology' },
  { clinic: 'General Surgery consultations', days: 'Wednesday', time: '8:00 am – 5:00 pm', department: 'surgery', showInOpeningHours: true },
  { clinic: 'ENT clinic', days: 'Every day', time: '8:00 am – 5:00 pm', department: 'ent', showInOpeningHours: true },
  { clinic: 'Dental clinic', days: 'Monday to Saturday', time: '8:00 am – 5:00 pm', department: 'dental', showInOpeningHours: true },
  { clinic: 'Ophthalmology clinic', days: 'Monday to Saturday', time: '8:00 am – 1:00 pm', department: 'ophthalmology', showInOpeningHours: true },
  { clinic: 'Paediatric clinic', days: 'Friday, Saturday and Sunday', time: '8:00 am – 5:00 pm', department: 'paediatrics' },
  { clinic: 'Immunisation clinic', days: 'Monday and Friday', time: '8:00 am – 1:00 pm', department: 'immunisation' },
];

module.exports = { CLINICS };
