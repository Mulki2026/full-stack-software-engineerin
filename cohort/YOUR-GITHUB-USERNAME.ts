interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Mulki",
  location: "Nairobi, Kenya",
  goals: [
    "Learn TypeScript",
    "Become a full-stack software engineer",
    "Build real-world software projects"
  ],
  githubUrl: "https://github.com/mulki2026"
};

function introduce(member: CohortMember): string {
  return `Hi, my name is ${member.name}, I am from ${member.location}, and my goals are ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
