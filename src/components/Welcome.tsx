const Welcome = (props: { message?: string }) => {
  return (
    <div>
      <h1 class="text-4xl text-center py-20">
        {props.message ?? 'Welcome to SolidJS'}
      </h1>
    </div>
  );
};

export default Welcome;
