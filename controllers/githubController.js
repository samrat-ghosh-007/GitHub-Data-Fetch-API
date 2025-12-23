const fetchGithubData = require('../services/githubService');
const calculateMetrics = require('../utils/githubMetric');


exports.analyzeGithub = async (req, res) => {
  try {
    const { username } = req.body;

    if (!username) {
      return res.status(400).json({ message: 'GitHub username is required' });
    }

    const rawGithubData = await fetchGithubData(username);

   
    const metrics = calculateMetrics(rawGithubData);

    res.status(200).json({
      success: true,
      metrics
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
