let totalUpvotes = 0;
let totalDownvotes = 0;
let totalVotes = 0;

function upvote() {
  totalUpvotes++;
  totalVotes++;

  updateVoteDisplay();
}

function downvote() {
  totalDownvotes++;
  totalVotes--;

  updateVoteDisplay();
}

function updateVoteDisplay() {
  document.getElementById("upvoteCount").textContent = totalUpvotes;
  document.getElementById("downvoteCount").textContent = totalDownvotes;
  document.getElementById("totalCount").textContent = totalVotes;
}