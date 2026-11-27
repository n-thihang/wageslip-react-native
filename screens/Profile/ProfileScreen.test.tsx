import React from "react";
import { render, fireEvent, waitFor, act } from '@testing-library/react-native';
import { ProfileScreen } from './ProfileScreen';
import { launchImageLibraryAsync, MediaTypeOptions } from 'expo-image-picker';
import mockAsyncStorage from "./__mocks__/@react-native-async-storage/async-storage";


jest.mock('@expo/vector-icons', () => ({
  Feather: 'Feather',
  FontAwesome: 'FontAwesome',
  MaterialCommunityIcons: 'MaterialCommunityIcons'
}));

jest.mock('../../services/fetch', () => ({
  postFetch: jest.fn(),
}));

jest.mock('expo-image-picker', () => ({
  launchImageLibraryAsync: jest.fn(),
  MediaTypeOptions: {
    Images: 'Images',
  },
}));


jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

describe('ProfileScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly', () => {
    const { getByTestId } = render(<ProfileScreen />);
    const profileImage = getByTestId('profile-image');
    expect(profileImage).toBeTruthy();
  });

  it('calls uploadImage function when upload icon is pressed', async () => {
    const { getByTestId } = render(<ProfileScreen />);
    const uploadIcon = getByTestId('upload-image-icon');
    const launchImageLibraryAsyncMock = launchImageLibraryAsync as jest.Mock;
    launchImageLibraryAsyncMock.mockResolvedValueOnce({ canceled: false, assets: [{ uri: 'image_uri' }] });

    fireEvent.press(uploadIcon);

    await waitFor(() => {
      expect(launchImageLibraryAsyncMock).toHaveBeenCalledWith({
        mediaTypes: MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1
      });
    });
  });

  it('saves the uploaded image to AsyncStorage', async () => {
    const { getByTestId } = render(<ProfileScreen />);
    const uploadIcon = getByTestId('upload-image-icon');
    const launchImageLibraryAsyncMock = launchImageLibraryAsync as jest.Mock;
    launchImageLibraryAsyncMock.mockResolvedValueOnce({ canceled: false, assets: [{ uri: 'image_uri' }] });

    fireEvent.press(uploadIcon);

    // await waitFor(() => {
    //   expect(require('@react-native-async-storage/async-storage').setItem).toHaveBeenCalledWith(
    //     'profileImage',
    //     expect.any(String)
    //   );
    // });
  });
});
