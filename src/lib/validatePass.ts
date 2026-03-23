export async function validatePass(teamNumber: string, teamName: string): Promise<boolean> {
  // Simulate latency as requested
  const delay = Math.floor(Math.random() * 400) + 300;
  await new Promise((resolve) => setTimeout(resolve, delay));
  
  const validTeams: Record<string, string> = {
    1: "Stranger Things",
    2: "Upside Down World",
    3: "Hawkins Research",
    4: "Demogorgon’s Hunt",
    5: "Mind Flayer’s Influence",
    6: "Eleven’s Origin",
    7: "Psychic Warfare"
  };

  const normKey = teamNumber.trim();
  const normVal = teamName.replace(/[^a-z0-9]/gi, '').toLowerCase();

  const actualTeamName = validTeams[normKey];
  
  if (!actualTeamName) return false;

  const expectedNormVal = actualTeamName.replace(/[^a-z0-9]/gi, '').toLowerCase();
  
  return normVal === expectedNormVal;
}
