const mockAsyncStorage = {
    profileImage: '',
    getItem: jest.fn().mockResolvedValue(null),
    setItem: jest.fn().mockResolvedValue(null),
  };
  
  export default mockAsyncStorage;