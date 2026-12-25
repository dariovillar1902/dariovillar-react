// Portfolio filters. Each one groups the spellings used in proyectos.json.
export const STACK_FILTERS = [
    { id: 'dotnet', label: '.NET / C#', tech: ['ASP.NET', '.NET', '.NET 9', '.NET Framework', 'C#'] },
    { id: 'react', label: 'React / Next.js', tech: ['React', 'Next.js'] },
    { id: 'typescript', label: 'TypeScript', tech: ['TypeScript'] },
    { id: 'javascript', label: 'JavaScript', tech: ['JavaScript', 'Node.js', 'jQuery'] },
    { id: 'sql', label: 'SQL', tech: ['SQL', 'SQL Server'] },
];

export const filterByStack = (projects, filterId) => {
    const filter = STACK_FILTERS.find(({ id }) => id === filterId);
    if (!filter) return projects;

    return projects.filter((project) => project.tecnologiasUtilizadas.some((tech) => filter.tech.includes(tech)));
};
