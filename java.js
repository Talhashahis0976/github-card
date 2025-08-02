async function fetchGitHubData() {
  const username = document.getElementById('usernameInput').value.trim();
  const loader = document.getElementById('loader');
  const profileCard = document.getElementById('profile');
  const repoList = document.getElementById('repo-list');
  const repoHeading = document.getElementById('repo-heading');

  // Reset
  profileCard.innerHTML = '';
  repoList.innerHTML = '';
  repoHeading.style.display = 'none';
  loader.style.display = 'block';

  if (!username) {
    loader.style.display = 'none';
    profileCard.innerHTML = '<p>Please enter a GitHub username.</p>';
    return;
  }

  try {
    // Fetch user profile
    const userRes = await fetch(`https://api.github.com/users/${username}`);
    if (!userRes.ok) throw new Error('User not found');
    const user = await userRes.json();

    // Fetch repos
    const reposRes = await fetch(`https://api.github.com/users/${username}/repos`);
    const repos = await reposRes.json();

    loader.style.display = 'none';

    // Show profile
    profileCard.innerHTML = `
      <img src="${user.avatar_url}" alt="Avatar">
      <h2>${user.name || user.login}</h2>
      <p>${user.bio || 'No bio available'}</p>
      <p class="profile-stats">👥 ${user.followers} Followers | 👤 ${user.following} Following</p>
      <p><a href="${user.html_url}" target="_blank">View GitHub Profile</a></p>
    `;

    // Show repos
    if (repos.length > 0) {
      repoHeading.style.display = 'block';

      repos.sort((a, b) => b.stargazers_count - a.stargazers_count); // Top stars first

      repos.forEach(repo => {
        const item = document.createElement('div');
        item.className = 'repo-item';
        item.innerHTML = `
          <a href="${repo.html_url}" target="_blank">${repo.name}</a>
          <p>${repo.description || 'No description'}</p>
          <p>⭐ ${repo.stargazers_count} | 🍴 ${repo.forks_count}</p>
        `;
        repoList.appendChild(item);
      });
    }

  } catch (error) {
    loader.style.display = 'none';
    profileCard.innerHTML = `<p style="color: red;">${error.message}</p>`;
  }
}
