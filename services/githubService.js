const axios = require('axios');

const GITHUB_API = 'https://api.github.com/graphql';

async function fetchGithubData(username) {
  const query = `
    query($username: String!) {
      user(login: $username) {
        login
        name
        createdAt
        followers {
          totalCount
        }
        repositories(first: 30, orderBy: {field: UPDATED_AT, direction: DESC}) {
          totalCount
          nodes {
            name
            createdAt
            updatedAt
            stargazerCount
            forkCount
            primaryLanguage {
              name
            }
            languages(first: 5) {
              edges {
                size
                node {
                  name
                }
              }
            }
            defaultBranchRef {
              target {
                ... on Commit {
                  history(first: 15) {
                    totalCount
                    edges {
                      node {
                        committedDate
                      }
                    }
                  }
                }
              }
            }
          }
        }
        contributionsCollection {
          contributionCalendar {
            totalContributions
          }
        }
      }
    }
  `;

  const response = await axios.post(
    GITHUB_API,
    {
      query,
      variables: { username }
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        'Content-Type': 'application/json'
      }
    }
  );

  if (response.data.errors) {
    throw new Error(response.data.errors[0].message);
  }

  return response.data.data.user;
}

module.exports = fetchGithubData;
