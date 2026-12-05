import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../../services/api";
import formatDate from "../../utils/formatDate";

export default function PublicProfilePage() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfile() {
      try {
        const response = await api.get(`/users/${id}`);
        setProfile(response.data.data.user);
        setPosts(response.data.data.posts || []);
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, [id]);

  if (loading) {
    return <p className="page-state">Loading profile…</p>;
  }

  if (error) {
    return <p className="alert alert-error">{error}</p>;
  }

  return (
    <section>
      <header className="detail-panel">
        <p className="eyebrow">CommunityLink member</p>
        <h1>{profile.name}</h1>
        {profile.location && <p>{profile.location}</p>}
        {profile.bio && <p className="detail-description">{profile.bio}</p>}
      </header>

      <section className="feed-section">
        <h2>Recent posts</h2>
        {posts.length === 0 ? (
          <p className="page-state">This member has not posted yet.</p>
        ) : (
          posts.map((post) => (
            <article className="feed-post" key={post._id}>
              {post.community?.name && (
                <p className="post-author">{post.community.name}</p>
              )}
              <p>{post.content}</p>
              <p>{formatDate(post.createdAt)}</p>
            </article>
          ))
        )}
      </section>
    </section>
  );
}
