import React from 'react';
import PostThumbnail from '../atoms/PostThumbnail';

interface PostGridProps {
  posts: { id: string; imageUrl: string; altText: string }[];
}

const PostGrid: React.FC<PostGridProps> = ({ posts }) => {
  return (
    <div className="grid grid-cols-3 gap-0.5 md:gap-1">
      {posts.map((post) => (
        <PostThumbnail key={post.id} src={post.imageUrl} alt={post.altText} />
      ))}
    </div>
  );
};

export default PostGrid; 