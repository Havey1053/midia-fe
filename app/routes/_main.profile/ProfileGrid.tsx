import ProfileThumbnail from './ProfileThumbnail'

interface PostData {
  id: string;
  imageUrl: string[];
  altText: string;
  likeCount: number;
  commentCount: number;
  username: string;
  comments: { id: string; username: string; text: string }[];
}

interface ProfileGridProps {
  posts: PostData[];
  onPostClick: (post: PostData, idx: number) => void;
}

const ProfileGrid = ({ posts, onPostClick }: ProfileGridProps) => {
  return (
    <div className="grid grid-cols-3 gap-0.5 md:gap-1">
      {posts.map((post, idx) => (
        <ProfileThumbnail
          key={post.id}
          src={post.imageUrl[0]}
          alt={post.altText}
          likes={post.likeCount}
          comments={post.commentCount}
          onClick={() => onPostClick(post, idx)}
        />
      ))}
    </div>
  )
}

export default ProfileGrid
