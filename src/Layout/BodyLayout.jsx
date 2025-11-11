import PropTypes from 'prop-types';

function BodyLayout({ children }) {
  BodyLayout.propTypes = {
    children: PropTypes.node.isRequired,
  };

  return <div className="min-h-screen h-screen w-full bg-white max-w-md mx-auto">{children}</div>;
}

export default BodyLayout;
