/* =========================================================
   SkillCore Institute — Official Certificate Registry
   Source: Diplomas Done.xlsx (Zafarwal Campus)
   Serial Numbers: C2000 – C2021 (22 Issued Certificates)
   ========================================================= */

const SKILLCORE_CERTIFICATES = [
  { serial: 'C2000', name: 'Sonia Aslam', fatherName: 'Irfan Ahmed', course: 'Digital Marketing', diplomaCourse: 'Digital Marketing Course', dateFull: 'Tuesday, August 18, 2026', dateShort: '08/18/2026' },
  { serial: 'C2001', name: 'Ayesha Hameed', fatherName: 'Abdul Hameed', course: 'Digital Marketing', diplomaCourse: 'Digital Marketing Course', dateFull: 'Tuesday, August 18, 2026', dateShort: '08/18/2026' },
  { serial: 'C2002', name: 'Adan Fatima', fatherName: 'Irfan Ahmed', course: 'Basic Course', diplomaCourse: 'Basics Computer Course', dateFull: 'Tuesday, August 18, 2026', dateShort: '08/18/2026' },
  { serial: 'C2003', name: 'Areesha Fatima', fatherName: 'Irfan Ahmed', course: 'Basic Course', diplomaCourse: 'Basics Computer Course', dateFull: 'Tuesday, August 18, 2026', dateShort: '08/18/2026' },
  { serial: 'C2004', name: 'Wasid Ali', fatherName: 'M. Safdar', course: 'Digital Marketing', diplomaCourse: 'Digital Marketing Course', dateFull: 'Tuesday, August 18, 2026', dateShort: '08/18/2026' },
  { serial: 'C2005', name: 'Ahmed Sohail', fatherName: 'M. Sohail', course: 'Basic Course', diplomaCourse: 'Basics Computer Course', dateFull: 'Tuesday, October 13, 2026', dateShort: '10/13/2026' },
  { serial: 'C2006', name: 'Umer Farooq', fatherName: 'M. Farooq', course: 'Basic Course', diplomaCourse: 'Basics Computer Course', dateFull: 'Tuesday, October 13, 2026', dateShort: '10/13/2026' },
  { serial: 'C2007', name: 'Ahmed Sohail', fatherName: 'M. Sohail', course: 'Digital Marketing', diplomaCourse: 'Digital Marketing Course', dateFull: 'Tuesday, October 13, 2026', dateShort: '10/13/2026' },
  { serial: 'C2008', name: 'Umer Farooq', fatherName: 'M. Farooq', course: 'Digital Marketing', diplomaCourse: 'Digital Marketing Course', dateFull: 'Tuesday, October 13, 2026', dateShort: '10/13/2026' },
  { serial: 'C2009', name: 'Abaid Ur Rehman', fatherName: 'Tariq Javed', course: 'Professional Course', diplomaCourse: 'Professional Computer Course', dateFull: 'Friday, October 16, 2026', dateShort: '10/16/2026' },
  { serial: 'C2010', name: 'Humair Ali', fatherName: 'Sajjad Ali', course: 'Basic Course', diplomaCourse: 'Basics Computer Course', dateFull: 'Friday, October 23, 2026', dateShort: '10/23/2026' },
  { serial: 'C2011', name: 'Humair Ali', fatherName: 'Sajjad Ali', course: 'Digital Marketing', diplomaCourse: 'Digital Marketing Course', dateFull: 'Friday, October 23, 2026', dateShort: '10/23/2026' },
  { serial: 'C2012', name: 'Jaweria Afzal', fatherName: 'M. Afzal', course: 'Basic Course', diplomaCourse: 'Basics Computer Course', dateFull: 'Thursday, October 29, 2026', dateShort: '10/29/2026' },
  { serial: 'C2013', name: 'Muhammad Umer Bilal', fatherName: 'M. Ibrahim Bilal', course: 'Basic Course', diplomaCourse: 'Basics Computer Course', dateFull: 'Friday, October 30, 2026', dateShort: '10/30/2026' },
  { serial: 'C2014', name: 'Muhammad Umer Bilal', fatherName: 'M. Ibrahim Bilal', course: 'Digital Marketing', diplomaCourse: 'Digital Marketing Course', dateFull: 'Friday, October 30, 2026', dateShort: '10/30/2026' },
  { serial: 'C2015', name: 'Muhammad Umer Bilal', fatherName: 'M. Ibrahim Bilal', course: 'Professional Course', diplomaCourse: 'Professional Computer Course', dateFull: 'Friday, October 30, 2026', dateShort: '10/30/2026' },
  { serial: 'C2016', name: 'Neha Shehzad', fatherName: 'Shehzad Ahmed', course: 'Professional Course', diplomaCourse: 'Professional Computer Course', dateFull: 'Friday, October 30, 2026', dateShort: '10/30/2026' },
  { serial: 'C2017', name: 'Neha Shehzad', fatherName: 'Shehzad Ahmed', course: 'Digital Marketing', diplomaCourse: 'Digital Marketing Course', dateFull: 'Friday, October 30, 2026', dateShort: '10/30/2026' },
  { serial: 'C2018', name: 'Areeba Shafique', fatherName: 'Mohammad Shafique', course: 'Digital Marketing', diplomaCourse: 'Digital Marketing Course', dateFull: 'Friday, November 27, 2026', dateShort: '11/27/2026' },
  { serial: 'C2019', name: 'Saim Ali', fatherName: 'Sajid Ali', course: 'Digital Marketing', diplomaCourse: 'Digital Marketing Course', dateFull: 'Monday, December 14, 2026', dateShort: '12/14/2026' },
  { serial: 'C2020', name: 'Saim Ali', fatherName: 'Sajid Ali', course: 'Basic Course', diplomaCourse: 'Basics Computer Course', dateFull: 'Monday, December 14, 2026', dateShort: '12/14/2026' },
  { serial: 'C2021', name: 'Hira Sarwar', fatherName: '', course: 'Basic Course', diplomaCourse: 'Basics Computer Course', dateFull: 'Monday, December 21, 2026', dateShort: '12/21/2026' }
];

function getCertificatesForStudent(name, fatherName) {
  const n = name.trim().toLowerCase();
  const f = (fatherName || '').trim().toLowerCase();
  return SKILLCORE_CERTIFICATES.filter(c =>
    c.name.trim().toLowerCase() === n &&
    (!f || c.fatherName.trim().toLowerCase() === f)
  );
}
