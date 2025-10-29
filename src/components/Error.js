import { useRouteError } from "react-router";
const Error = () => {
  const error = useRouteError();
  return (
    <div>
      <h1>Oops! something went wrong</h1>
      <p>
        {error.status} : {error.statusText} {error.message}
      </p>
    </div>
  );
};
export default Error;
