import ProfileThumbnail from './ProfileThumbnail'
import React, { useState } from 'react';
import ProfilePostsCommentModal from '~/routes/_main.profile/ProfilePostsCommentModal';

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
    imageUrl: 'https://th.bing.com/th/id/OIP.0iqvqUM-_MntTZp4CMBaigHaEK?r=0&rs=1&pid=ImgDetMain',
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
    imageUrl: 'https://th.bing.com/th?id=OIF.%2fUUTzpdy%2bz2LUNBknJwoSQ&r=0&rs=1&pid=ImgDetMain',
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
    imageUrl: 'https://i.pinimg.com/originals/00/28/c7/0028c71f6fe9fce5f87d117f5c5aeeee.jpg',
    altText: 'Mock Post 3',
    likeCount: 8,
    commentCount: 3,
    username: 'user1',
    comments: [
        { id: 'c6', username: 'userC', text: 'Great photo. Nice!' },
    ]
  },
  {
    id: '4',
    imageUrl: 'https://th.bing.com/th/id/R.4a10cc5456ddb0170e461fc60b002a98?rik=E49HgzWnOvklZw&riu=http%3a%2f%2fbeddingnewsnow.com%2fwp-content%2fuploads%2f2024%2f06%2fphotos.png&ehk=Ko4PmfmN7jF%2baqhjYS9ihVYeD80x8yXuvld9vSOUIo8%3d&risl=&pid=ImgRaw&r=0',
    altText: 'Mock Post 4',
    likeCount: 1,
    commentCount: 3,
    username: 'user1',
    comments: [
        { id: 'c7', username: 'userB', text: 'Great photo!' },
    ]
  },
  {
    id: '5',
    imageUrl: 'https://img.freepik.com/premium-photo/sunset-river_948735-270276.jpg',
    altText: 'Mock Post 5',
    likeCount: 18,
    commentCount: 35,
    username: 'user1',
    comments: [
        { id: 'c8', username: 'userB', text: 'Great photo!' },
    ]
  },
];

interface ProfileGridProps {
  posts: { id: string; imageUrl: string; altText: string }[]
}

const ProfileGrid = ({ }: ProfileGridProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<PostData | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handlePostClick = (post: PostData, idx: number) => {
    setSelectedPost(post);
    setSelectedIndex(idx);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPost(null);
    setSelectedIndex(null);
  };

  return (
    <div className="grid grid-cols-3 gap-0.5 md:gap-1">
      {mockPosts.map((post, idx) => (
        <ProfileThumbnail
          key={post.id}
          src={post.imageUrl}
          alt={post.altText}
          likes={post.likeCount}
          comments={post.comments.length}
          onClick={() => handlePostClick(post, idx)}
        />
      ))}

      {selectedPost !== null && selectedIndex !== null && (
        <ProfilePostsCommentModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          post={{
            imageUrl: mockPosts[selectedIndex].imageUrl,
            username: mockPosts[selectedIndex].username,
            caption: mockPosts[selectedIndex].altText,
            likes: mockPosts[selectedIndex].likeCount,
            date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' }),
            comments: mockPosts[selectedIndex].comments
          }}
          posts={mockPosts}
          selectedIndex={selectedIndex}
          setSelectedIndex={setSelectedIndex}
        />
      )}
    </div>
  )
}

export default ProfileGrid
