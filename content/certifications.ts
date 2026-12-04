/** Drop each PDF into public/documents/ with the file name below; its buttons then appear after a rebuild.
 *  For a preview image, add public/images/certificates/<preview>. */
export const certifications = [
  {
    title: "Introduction to Model Context Protocol",
    issuer: "Anthropic — Claude Academy",
    date: "Issued 4 December 2026",
    detail: "Claude Academy course completion badge covering the Model Context Protocol (MCP). Credential ID: 5bab41f48d701836130f2ca181c40d43.",
    file: "Claude_Academy_Introduction_to_MCP.pdf",
    verify: "https://academy.claude.com/verify/5bab41f48d701836130f2ca181c40d43",
  },
  {
    title: "Claude Code 101",
    issuer: "Anthropic — Claude Academy",
    date: "Issued 3 December 2026",
    detail: "Claude Academy course completion badge for Claude Code. Credential ID: 3142d0e5ea6627fda51532356863eae1.",
    file: "Claude_Academy_Claude_Code_101.pdf",
    verify: "https://academy.claude.com/verify/3142d0e5ea6627fda51532356863eae1",
  },
  {
    title: "IBM Data Science Professional Certificate",
    issuer: "IBM / Coursera",
    date: "Completed 16 July 2025",
    detail: "12 courses, including Python for Data Science and AI, SQL, Data Analysis, Data Visualization, Machine Learning with Python, Applied Data Science Capstone and Generative AI.",
    file: "IBM_Data_Science_Certificate.pdf",
    preview: "ibm-data-science.png",
    verify: "https://coursera.org/verify/professional-cert/8VIOZVQRLRZJ",
  },
  {
    title: "SQL (Advanced)",
    issuer: "HackerRank",
    date: "Earned 29 January 2026",
    detail: "Certificate of Accomplishment. Certificate ID: CDD4355918AE.",
    file: "HackerRank_SQL_Advanced_Certificate.pdf",
    preview: "hackerrank-sql.png",
    verify: "",
  },
];
export const completionLetter = {
  file: "Commtel_Internship_Completion_Letter.pdf",
  date: "17 July 2026",
};
