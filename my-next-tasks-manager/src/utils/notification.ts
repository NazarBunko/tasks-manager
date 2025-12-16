import toast from "react-hot-toast";

export const customAlert = (title: string, message: string) => {
  const isError = /error|fail|fault|помилка|увага|заборонено/i.test(title + message);

  if (isError) {
    toast.error(message, {
      duration: 4000,
      id: message, 
      style: {
        border: '1px solid #EF4444',
        padding: '12px',
        color: '#333',
      },
    });
  } else {
    toast.success(message, {
      duration: 3000,
      id: message,
      style: {
        border: '1px solid #10B981',
        padding: '12px',
        color: '#333',
      },
    });
  }
};

export const notifySuccess = (message: string) => toast.success(message);
export const notifyError = (message: string) => toast.error(message);