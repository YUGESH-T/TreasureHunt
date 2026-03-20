export async function validatePass(teamNumber: string, teamName: string): Promise<boolean> {
  // Simulate latency as requested
  const delay = Math.floor(Math.random() * 400) + 300;
  await new Promise((resolve) => setTimeout(resolve, delay));
  
  const validTeams: Record<string, string> = {
    1: "Somophore", 2: "Infrastructure", 3: "Counseling", 4: "Dormitory", 5: "Academics",
    6: "Examination", 7: "Objectives", 8: "Curriculum", 9: "Dormitory", 10: "Graduation",
    11: "Research", 12: "Thesis", 13: "Scholarship", 14: "Alumni", 15: "Transcript",
    16: "Counseling", 17: "Lecture", 18: "Dean", 19: "Graduation", 20: "Freshman",
    21: "Sophomore", 22: "Junior", 23: "Senior", 24: "Student", 25: "Office",
    26: "Academics", 27: "Electives", 28: "Studies", 29: "Infrastructure ", 30: "Objectives"
  };

  const normKey = teamNumber.trim();
  const normVal = teamName.replace(/[^a-z0-9]/gi, '').toLowerCase();

  const actualTeamName = validTeams[normKey];
  
  if (!actualTeamName) return false;

  const expectedNormVal = actualTeamName.replace(/[^a-z0-9]/gi, '').toLowerCase();
  
  return normVal === expectedNormVal;
}
