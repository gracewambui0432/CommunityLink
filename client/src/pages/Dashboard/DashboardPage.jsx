import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";
import "./dashboard.css";

export default function DashboardPage() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [feedError, setFeedError] = useState("");
  const [feedLoading, setFeedLoading] = useState(true);
  const firstName = user?.name?.trim().split(/\s+/)[0] || "there";

  useEffect(() => {
    async function loadFeed() {
      try {
        const response = await api.get("/posts/feed");
        setPosts(response.data.data.items || []);
      } catch (error) {
        setFeedError(error.message);
      } finally {
        setFeedLoading(false);
      }
    }

    loadFeed();
  }, []);

  return (
    <div className="dashboard-main">
      <section className="dashboard-welcome">
        <p className="eyebrow">Your space, your people</p>
        <h1>Welcome to your community, {firstName}.</h1>
        <p>
          A place to connect, share ideas, and keep up with the groups you
          care about.
        </p>
      </section>

      <section className="dashboard-member-card" aria-labelledby="member-heading">
        <span className="dashboard-avatar" aria-hidden="true">
          {user?.avatar ? <img src={user.avatar} alt="" /> : "CL"}
        </span>
        <div>
          <p className="eyebrow">Member profile</p>
          <h2 id="member-heading">{user?.name || "CommunityLink member"}</h2>
          <p className="dashboard-member-meta">
            {user?.bio || "Welcome to your CommunityLink profile."}
          </p>
        </div>
      </section>

      <section className="dashboard-updates" aria-labelledby="updates-heading">
        <p className="eyebrow">Community updates</p>
        <h2 id="updates-heading">Your feed starts here</h2>
        {feedLoading ? (
          <p className="page-state">Loading your feed…</p>
        ) : feedError ? (
          <p className="alert alert-error">{feedError}</p>
        ) : posts.length === 0 ? (
          <div className="dashboard-feed-empty">
            <p>
              Join a conversation or explore a community to see what everyone
              is sharing.
            </p>
            <Link to="/communities">Explore communities</Link>
          </div>
        ) : (
          <div className="dashboard-feed-list">
            {posts.map((post) => (
              <article className="feed-post" key={post._id}>
                <p className="post-author">
                  <Link to={`/users/${post.author?._id}`}>
                    {post.author?.name || "Community member"}
                  </Link>
                </p>
                {post.community?.name && (
                  <p>{post.community.name}</p>
                )}
                <p>{post.content}</p>
                <p>{post.likeCount || 0} likes</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
