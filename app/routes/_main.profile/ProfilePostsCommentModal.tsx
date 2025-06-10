import React, { useState, useEffect } from 'react';
import { BookmarkIcon, PaperAirplaneIcon, FaceSmileIcon, HeartIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { Dialog } from '@headlessui/react';

interface Comment {
  id: string;
  username: string;
  text: string;
}

interface ProfilePostsCommentModalProps {
  isOpen: boolean;
  onClose: () => void;
  post: {
    imageUrl: string;
    username: string; 
    caption: string;
    likes: number;
    date: string;
    comments: Comment[];
  };
  posts: any[];
  selectedIndex: number;
  setSelectedIndex: (idx: number) => void;
}

const ANIMATION_DURATION = 350;

const ProfilePostsCommentModal: React.FC<ProfilePostsCommentModalProps> = ({ isOpen, onClose, post, posts, selectedIndex, setSelectedIndex }) => {
  const [show, setShow] = useState(isOpen);
  const [animate, setAnimate] = useState(false);
  const [comment, setComment] = useState('');
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);

  useEffect(() => {
    if (isOpen) {
      setShow(true);
      setTimeout(() => setAnimate(true), 10);
    } else {
      setAnimate(false);
      const timeout = setTimeout(() => setShow(false), ANIMATION_DURATION);
      return () => clearTimeout(timeout);
    }
  }, [isOpen]);

  if (!show) return null;

  const handleLike = () => {
    if (!liked) {
      setLiked(true);
      setLikeCount(likeCount + 1);
    } else {
      setLiked(false);
      setLikeCount(likeCount - 1);
    }
  };

  return (
    <>
      {/* Nút điều hướng ngoài cùng màn hình */}
      <button
        className="fixed left-3 top-1/2 -translate-y-1/2 z-[100] bg-white dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-black dark:text-white rounded-full p-1.5 transition disabled:opacity-40 disabled:cursor-not-allowed shadow cursor-pointer"
        onClick={() => setSelectedIndex(selectedIndex - 1)}
        disabled={selectedIndex === 0}
        aria-label="Bài trước"
      > 
        <ChevronLeftIcon className="h-5 w-5" />
      </button>
      <button
        className="fixed right-3 top-1/2 -translate-y-1/2 z-[100] bg-white dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-black dark:text-white rounded-full p-1.5 transition disabled:opacity-40 disabled:cursor-not-allowed shadow cursor-pointer"
        onClick={() => setSelectedIndex(selectedIndex + 1)}
        disabled={selectedIndex === posts.length - 1}
        aria-label="Bài kế tiếp"
      >
        <ChevronRightIcon className="h-5 w-5" />
      </button>

      <Dialog 
        open={isOpen} 
        onClose={onClose} 
        className="fixed inset-0 z-50 overflow-y-auto"
      >
        <div className="fixed inset-0 bg-black/40 transition-opacity" aria-hidden="true" onClick={onClose} />
        
        <div className="flex min-h-full items-center justify-center p-1 sm:p-4">
          <Dialog.Panel
            className={`relative z-10 w-full h-full max-w-6xl max-h-[100vh] overflow-hidden rounded-lg bg-white dark:bg-gray-900 transition-all duration-[350ms] ease-in-out
              ${animate ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-5'}
            `}
            style={{ willChange: 'opacity, transform' }}
          >
            <div className="flex h-[95vh] min-h-[400px]">
              {/* Image Section */}
              <div className="w-1/2 h-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center">
                <img
                  src={post.imageUrl}
                  alt="Post"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Content Section */}
              <div className="w-1/2 flex flex-col border-l border-gray-200 dark:border-gray-700">
                {/* Header */}
                <div className="flex items-center gap-3 p-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700" />
                  <span className="font-semibold font-['Helvetica'] text-gray-900 dark:text-white">{post.username}</span>
                </div>
                {/* Comments Section */}
                <div className="flex-1 overflow-y-auto p-4 border-b border-gray-200 dark:border-gray-700 space-y-4">
                  {/* Comments */}
                  {post.comments && post.comments.map((c) => (
                    <div key={c.id} className="flex items-start gap-3">
                      <div className="h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700" />
                      <div>
                        <span className="font-semibold font-['Helvetica'] mr-2 text-gray-900 dark:text-white">{c.username}</span>
                        <span className="font-['Helvetica'] text-gray-900 dark:text-gray-100">{c.text}</span>
                      </div>
                    </div>
                  ))}
                </div>
                {/* Comment Section */}
                <div className="p-4">
                  <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400 mb-4 font-['Helvetica']">
                    <div className="flex items-center gap-2">
                      <button className={`p-1 ${liked ? 'text-red-500' : 'hover:text-red-500 text-gray-600 dark:text-gray-400'}`} onClick={handleLike}>
                        <HeartIcon className={`h-6 w-6 ${liked ? 'fill-red-500' : ''}`} />
                      </button>
                      <span>{likeCount} likes</span>
                    </div>
                    <span>{post.date}</span>
                  </div>
                  {/* Comment Input */}
                  <div className="flex items-center gap-2 border-t border-gray-200 dark:border-gray-700 pt-4">
                    <button className="p-1 hover:text-gray-600 dark:hover:text-gray-300 text-gray-600 dark:text-gray-400">
                      <FaceSmileIcon className="h-6 w-6" />
                    </button>
                    <input
                      type="text"
                      placeholder="Add a comment..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="flex-1 border-none focus:ring-0 text-sm font-['Helvetica'] bg-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                    />
                    <button 
                      className={`p-1 ${comment.trim() ? 'text-blue-500' : 'text-gray-400 dark:text-gray-500'}`}
                      disabled={!comment.trim()}
                    >
                      <PaperAirplaneIcon className="h-6 w-6" />
                    </button>
                    <button className="p-1 hover:text-gray-600 dark:hover:text-gray-300 text-gray-600 dark:text-gray-400">
                      <BookmarkIcon className="h-6 w-6" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </>
  );
};

export default ProfilePostsCommentModal; 