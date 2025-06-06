import React, { useState } from 'react';
import ProfilePostItem from './ProfileThumbnail';
import ProfilePostsCommentModal from './ProfilePostsCommentModal';

interface PostData {
  id: string;
  imageUrl: string;
  altText: string;
  likeCount: number;
  commentCount: number;
  username: string;
  comments: { id: string; username: string; text: string }[];
}

const mockPosts: PostData[] = [
  {
    id: '1',
    imageUrl: 'https://th.bing.com/th/id/OIP.zbcm3RlvPYn8QWYRkDQZbAHaHb?r=0&rs=1&pid=ImgDetMain',
    altText: 'Mock Post 1',
    likeCount: 10,
    commentCount: 5,
    username: 'user1',
    comments: [
      { id: 'c1', username: 'userA', text: 'Awesome pic!' },
      { id: 'c2', username: 'userB', text: 'Nice!' },
    ],
  },
  {
    id: '2',
    imageUrl: 'https://th.bing.com/th/id/OIP.zbcm3RlvPYn8QWYRkDQZbAHaHb?r=0&rs=1&pid=ImgDetMain',
    altText: 'Mock Post 2',
    likeCount: 25,
    commentCount: 12,
    username: 'user1',
    comments: [
      { id: 'c3', username: 'userC', text: 'Cool shot.' },
      { id: 'c4', username: 'userD', text: 'Love it!' },
      { id: 'c5', username: 'userA', text: 'Keep it up!' },
    ],
  },
  {
    id: '3',
    imageUrl: 'https://th.bing.com/th/id/OIP.zbcm3RlvPYn8QWYRkDQZbAHaHb?r=0&rs=1&pid=ImgDetMain',
    altText: 'Mock Post 3',
    likeCount: 8,
    commentCount: 3,
    username: 'user1',
    comments: [
        { id: 'c6', username: 'userB', text: 'Great photo!' },
    ]
  },
  {
    id: '4',
    imageUrl: 'https://th.bing.com/th/id/OIP.zbcm3RlvPYn8QWYRkDQZbAHaHb?r=0&rs=1&pid=ImgDetMain',
    altText: 'Mock Post 4',
    likeCount: 1,
    commentCount: 3,
    username: 'user2',
    comments: [
        { id: 'c6', username: 'userB', text: 'Great photo!' },
    ]
  }
];

interface ProfileGridProps {
}

const ProfileGrid = ({ }: ProfileGridProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<PostData | null>(null);

  const handlePostClick = (post: PostData) => {
    setSelectedPost(post);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPost(null);
  };

  return (
    <div className="grid grid-cols-3 gap-0.5 md:gap-1">
      {mockPosts.map((post) => (
        <ProfilePostItem
          key={post.id}
          src={post.imageUrl}
          alt={post.altText}
          likeCount={post.likeCount}
          commentCount={post.commentCount}
          onPostClick={() => handlePostClick(post)}
        />
      ))}

      {selectedPost && (
        <ProfilePostsCommentModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          imageUrl={selectedPost.imageUrl}
          comments={selectedPost.comments}
          username={selectedPost.username}
        />
      )}
    </div>
  );
};

export default ProfileGrid;
