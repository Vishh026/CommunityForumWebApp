import Comment from "./Comment";

const CommentThread = ({ comments }) => {
  const topComments = comments.filter((c) => c.parentId === null);

  return (
    <div>
      {topComments.map((c) => (
        <Comment key={c.id} comment={c} allComments={comments} />
      ))}
    </div>
  );
};

export default CommentThread;
