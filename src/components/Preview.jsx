const Preview = ({ formData }) => {
    return (
      <div>
        <h2 className="text-xl font-bold mb-4">Preview</h2>
        <pre className="bg-gray-100 p-4 rounded">
          {JSON.stringify(formData, null, 2)}
        </pre>
      </div>
    );
  };
  
  export default Preview;
  