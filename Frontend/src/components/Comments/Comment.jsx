const Comment = ({ comment, allComments }) => {
  // Find replies
  const replies = allComments.filter(
    (c) => c.parentId === comment.id
  );

  return (
    <div className="ml-4 mt-4 border-l border-[#c3c4cc] pl-4 rounded-sm  ">
      <p className="text-sm">
        <span className="font-semibold">{comment.author}</span> {comment.text}
      </p>

      {/* Recursively render children */}
      {replies.map((reply) => (
        <Comment
          key={reply.id}
          comment={reply}
          allComments={allComments}
        />
      ))}
    </div>
  );
};

export default Comment;
