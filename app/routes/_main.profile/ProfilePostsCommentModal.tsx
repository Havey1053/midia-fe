import React, { useState, useEffect, useRef } from 'react';
import { BookmarkIcon, PaperAirplaneIcon, FaceSmileIcon, HeartIcon, ChevronLeftIcon, ChevronRightIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import EmojiPicker, { Theme } from 'emoji-picker-react';

interface EmojiClickData {
  emoji: string;
  activeSkinTone: string;
  names: string[];
  unified: string;
}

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
  thumbnailRect?: DOMRect;
}

const ProfilePostsCommentModal: React.FC<ProfilePostsCommentModalProps> = ({ isOpen, onClose, post, posts, selectedIndex, setSelectedIndex, thumbnailRect }) => {
  const [show, setShow] = useState(isOpen);
  const [animate, setAnimate] = useState(false);
  const [comment, setComment] = useState('');
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const commentInputRef = useRef<HTMLInputElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const emojiPickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setShow(true);
      if (thumbnailRect && imageRef.current) {
        const image = imageRef.current;
        const modalRect = image.parentElement?.getBoundingClientRect();
        if (modalRect) {
          const scale = thumbnailRect.width / modalRect.width;
          const translateX = thumbnailRect.left - modalRect.left;
          const translateY = thumbnailRect.top - modalRect.top;
          
          image.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
          image.style.transition = 'none';
          
          image.offsetHeight;
          
          image.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
          image.style.transform = 'translate(0, 0) scale(1)';
        }
      }
      setTimeout(() => {
        setAnimate(true);
        commentInputRef.current?.focus();
      }, 10);
    } else {
      setAnimate(false);
      const timeout = setTimeout(() => setShow(false), 350);
      return () => clearTimeout(timeout);
    }
  }, [isOpen, thumbnailRect]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      
      switch (e.key) {
        case 'ArrowLeft':
          if (selectedIndex > 0) {
            e.preventDefault();
            setSelectedIndex(selectedIndex - 1);
          }
          break;
        case 'ArrowRight':
          if (selectedIndex < posts.length - 1) {
            e.preventDefault();
            setSelectedIndex(selectedIndex + 1);
          }
          break;
        case 'Escape':
          e.preventDefault();
          onClose();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, posts.length, setSelectedIndex, onClose]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (emojiPickerRef.current && !emojiPickerRef.current.contains(event.target as Node)) {
        setShowEmojiPicker(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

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

  const onEmojiClick = (emojiData: EmojiClickData) => {
    setComment(prev => prev + emojiData.emoji);
    setShowEmojiPicker(false);
  };

  return (
    <Transition show={isOpen} as={Fragment}>
      <Dialog 
        as="div"
        className="fixed inset-0 overflow-hidden z-50"
        onClose={onClose}
        initialFocus={commentInputRef}
      >
        <div className="min-h-screen px-4 text-center">
          {/* Overlay */}
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div 
              className="fixed inset-0 bg-black/10 z-[40] transition-opacity duration-300"
              onClick={onClose}
              role="presentation"
            />
          </Transition.Child>

          {/* Navigation Buttons */}
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 -translate-x-5"
            enterTo="opacity-100 translate-x-0"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 translate-x-0"
            leaveTo="opacity-0 -translate-x-5"
          >
            <button
              className="fixed left-3 top-1/2 -translate-y-1/2 z-[100] bg-white dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-black dark:text-white rounded-full p-1.5 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed shadow cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              onClick={() => setSelectedIndex(selectedIndex - 1)}
              disabled={selectedIndex === 0}
              aria-label="Bài trước"
            > 
              <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          </Transition.Child>

          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 translate-x-5"
            enterTo="opacity-100 translate-x-0"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 translate-x-0"
            leaveTo="opacity-0 translate-x-5"
          >
            <button
              className="fixed right-3 top-1/2 -translate-y-1/2 z-[100] bg-white dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-black dark:text-white rounded-full p-1.5 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed shadow cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              onClick={() => setSelectedIndex(selectedIndex + 1)}
              disabled={selectedIndex === posts.length - 1}
              aria-label="Bài kế tiếp"
            >
              <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          </Transition.Child>

          {/* Close Button */}
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 -translate-y-5"
            enterTo="opacity-100 translate-y-0"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 translate-y-0"
            leaveTo="opacity-0 -translate-y-5"
          >
            <button
              className="fixed top-4 right-4 z-[100] bg-white dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-black dark:text-white rounded-full p-1.5 transition-all duration-300 shadow cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              onClick={onClose}
              aria-label="Đóng"
            >
              <XMarkIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          </Transition.Child>

          {/* Modal Content */}
          <div className="flex justify-center items-center h-full min-h-screen">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <div 
                className="w-full max-w-6xl h-[95vh] min-h-[400px] overflow-hidden text-left bg-white dark:bg-black shadow-xl rounded-lg z-[50] transform transition-all duration-300"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex h-full min-h-[400px]">
                  {/* Image Section */}
                  <div className="w-1/2 h-full bg-gray-50 dark:bg-black flex items-center justify-center overflow-hidden">
                    <img
                      ref={imageRef}
                      src={post.imageUrl}
                      alt={post.caption || "Post image"}
                      className="w-full h-full object-cover will-change-transform"
                      style={{
                        transformOrigin: 'center',
                        backfaceVisibility: 'hidden'
                      }}
                    />
                  </div>

                  {/* Content Section */}
                  <div className="w-1/2 flex flex-col border-l border-gray-200 dark:border-gray-800">
                    {/* Header */}
                    <div className="flex items-center gap-3 p-4 border-b border-gray-200 dark:border-gray-800">
                      <div className="h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-800" />
                      <span className="font-semibold font-['Helvetica'] text-gray-900 dark:text-white">{post.username}</span>
                    </div>

                    {/* Comments Section */}
                    <div 
                      className="flex-1 overflow-y-auto p-4 border-b border-gray-200 dark:border-gray-800 space-y-4"
                      tabIndex={0}
                      role="region"
                      aria-label="Comments section"
                    >
                      {post.comments && post.comments.map((c) => (
                        <div key={c.id} className="flex items-start gap-3">
                          <div className="h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-800" />
                          <div>
                            <span className="font-semibold font-['Helvetica'] mr-2 text-gray-900 dark:text-white">{c.username}</span>
                            <span className="font-['Helvetica'] text-gray-900 dark:text-gray-100">{c.text}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Actions and Comment Input */}
                    <div className="p-4">
                      <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-300 mb-4 font-['Helvetica']">
                        <div className="flex items-center gap-2">
                          <button 
                            className={`p-1 ${liked ? 'text-red-500' : 'hover:text-red-500 text-gray-600 dark:text-gray-300'} focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 rounded-full`} 
                            onClick={handleLike}
                            aria-label={liked ? "Unlike post" : "Like post"}
                          >
                            <HeartIcon className={`h-6 w-6 ${liked ? 'fill-red-500' : ''}`} aria-hidden="true" />
                          </button>
                          <span>{likeCount} likes</span>
                        </div>
                        <span>{post.date}</span>
                      </div>

                      {/* Comment Input */}
                      <div className="flex items-center gap-2 border-t border-gray-200 dark:border-gray-800 pt-4 relative">
                        <div ref={emojiPickerRef} className="relative">
                          <button 
                            className="p-1 hover:text-gray-600 dark:hover:text-gray-200 text-gray-600 dark:text-gray-300 focus:outline-none focus:ring-offset-2 rounded-full cursor-pointer"
                            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                            aria-label="Add emoji"
                          >
                            <FaceSmileIcon className="h-6 w-6" aria-hidden="true" />
                          </button>
                          {showEmojiPicker && (
                            <div className="absolute bottom-full left-0 mb-2 z-[60]">
                              <EmojiPicker
                                onEmojiClick={onEmojiClick}
                                width={300}
                                height={400}
                                theme={Theme.LIGHT}
                              />
                            </div>
                          )}
                        </div>
                        <input
                          ref={commentInputRef}
                          type="text"
                          placeholder="Add a comment..."
                          value={comment}
                          onChange={(e) => setComment(e.target.value)}
                          className="flex-1 border-none outline-none focus:ring-0 focus:outline-none text-sm font-['Helvetica'] bg-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                          aria-label="Comment input"
                        />
                        <button 
                          className={`p-1 ${comment.trim() ? 'text-blue-500' : 'text-gray-400 dark:text-gray-500'} focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-full disabled:opacity-50 disabled:cursor-not-allowed`}
                          disabled={!comment.trim()}
                          aria-label="Send comment"
                        >
                          <PaperAirplaneIcon className="h-6 w-6" aria-hidden="true" />
                        </button>
                        <button 
                          className="p-1 hover:text-gray-600 dark:hover:text-gray-200 text-gray-600 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-full"
                          aria-label="Save post"
                        >
                          <BookmarkIcon className="h-6 w-6" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default ProfilePostsCommentModal; 