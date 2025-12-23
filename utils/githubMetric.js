function calculateMetrics(githubUser) {
  const repos = githubUser.repositories.nodes;

  let totalCommits = 0;
  let commitDates = [];
  let languageSizes = {};

  repos.forEach(repo => {
    const history = repo.defaultBranchRef?.target?.history;

    if (history) {
      totalCommits += history.totalCount;

      history.edges.forEach(edge => {
        commitDates.push(new Date(edge.node.committedDate));
      });
    }

    repo.languages.edges.forEach(lang => {
      const langName = lang.node.name;
      languageSizes[langName] =
        (languageSizes[langName] || 0) + lang.size;
    });
  });

  //Average commits per week
  const weeks = 12; 
  const avgCommitsPerWeek = Math.round(totalCommits / weeks);

  //Language distribution
  const totalSize = Object.values(languageSizes).reduce((a, b) => a + b, 0);
  const languageDistribution = {};

  for (let lang in languageSizes) {
    languageDistribution[lang] = Math.round(
      (languageSizes[lang] / totalSize) * 100
    );
  }

  //Consistency Score
  const uniqueDays = new Set(
    commitDates.map(date => date.toDateString())
  ).size;

  const consistencyScore = Math.min(
    10,
    (uniqueDays / 90) * 10
  ).toFixed(1);

  return {
    totalRepos: repos.length,
    totalCommits,
    avgCommitsPerWeek,
    languageDistribution,
    consistencyScore: Number(consistencyScore)
  };
}

module.exports = calculateMetrics;
