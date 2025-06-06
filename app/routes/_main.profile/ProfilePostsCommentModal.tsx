import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { XMarkIcon } from '@heroicons/react/24/outline';

interface Comment {
  id: string;
  username: string;
  text: string;
}

interface ProfilePostsCommentModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  comments: Comment[]; 
  username: string; // Username of the post owner
}

const ProfilePostsCommentModal: React.FC<ProfilePostsCommentModalProps> = ({
  isOpen,
  onClose,
  imageUrl,
  comments,
  username,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);

  // Close modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  // Close modal when pressing Escape key
  useEffect(() => {
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscapeKey);
    } else {
      document.removeEventListener('keydown', handleEscapeKey);
    }

    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div
        ref={modalRef}
        className="bg-white rounded-lg overflow-hidden max-w-4xl w-full flex max-h-[90vh]"
      >
        {/* Left Half: Image */}
        <div className="w-1/2 flex items-center justify-center bg-black">
          <img src={imageUrl} alt="Post" className="max-h-[90vh] object-contain" />
        </div>

        {/* Right Half: Comments */}
        <div className="w-1/2 flex flex-col">
          {/* Header (Placeholder) */}
          <div className="p-4 border-b">
            <h3 className="font-semibold">{username}</h3>
          </div>

          {/* Comments List */}
          <div className="flex-grow overflow-y-auto p-4">
            {comments.map((comment) => (
              <div key={comment.id} className="mb-2">
                <span className="font-semibold mr-1">{comment.username}</span>
                <span>{comment.text}</span>
              </div>
            ))}
          </div>

          {/* Add Comment Section (Placeholder) */}
          <div className="p-4 border-t">
            <input type="text" placeholder="Add a comment..." className="w-full border rounded p-2" />
          </div>
        </div>
      </div>

      {/* Close Button */}
      <button
        className="absolute top-4 right-4 text-white hover:text-gray-300"
        onClick={onClose}
        aria-label="Close modal"
      >
        <XMarkIcon className="h-6 w-6" />
      </button>
    </div>,
    document.body // Render modal into the body
  );
};

export default ProfilePostsCommentModal; 