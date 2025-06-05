import React from 'react';

interface PostThumbnailProps {
  src: string;
  alt: string;
}

const PostThumbnail: React.FC<PostThumbnailProps> = ({ src, alt }) => {
  return (
    <div className="relative w-full h-0 pb-[100%] overflow-hidden">
      <img
        src={src}
        alt={alt}
        className="absolute top-0 left-0 w-full h-full object-cover"
      />
    </div>
  );
};

export default PostThumbnail; 