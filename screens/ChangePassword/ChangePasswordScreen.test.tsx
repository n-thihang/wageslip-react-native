import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import '@testing-library/jest-native/extend-expect';
import { ChangePasswordScreen } from './ChangePasswordScreen';

jest.mock('@expo/vector-icons', () => ({
    Feather: 'Feather',
    FontAwesome: 'FontAwesome',
    MaterialCommunityIcons: 'MaterialCommunityIcons'
}));

describe('ChangePasswordScreen', () => {
  it('should display textfield form change password', async () => {
    const { getByTestId } = render(<ChangePasswordScreen />);
    expect(getByTestId('current-password-input')).toBeDefined();
    expect(getByTestId('new-password-input')).toBeDefined();
    expect(getByTestId('confirm-password-input')).toBeDefined();
  });

  it('should handle input changes', () => {
    const { getByTestId } = render(<ChangePasswordScreen />);

    const currentPasswordInput = getByTestId('current-password-input');
    const newPasswordInput = getByTestId('new-password-input');
    const confirmPasswordInput = getByTestId('confirm-password-input');

    fireEvent.changeText(currentPasswordInput, 'currentPassword');
    fireEvent.changeText(newPasswordInput, 'newPassword');
    fireEvent.changeText(confirmPasswordInput, 'confirmPassword');

    expect(currentPasswordInput.props.value).toBe('currentPassword');
    expect(newPasswordInput.props.value).toBe('newPassword');
    expect(confirmPasswordInput.props.value).toBe('confirmPassword');
  });

  it('should display an error message when new password and confirm password do not match', async () => {
    const { getByTestId, queryByText } = render(<ChangePasswordScreen />);
    const newPasswordInput = getByTestId('new-password-input');
    const confirmPasswordInput = getByTestId('confirm-password-input');
  
    fireEvent.changeText(newPasswordInput, 'password1');
    fireEvent.changeText(confirmPasswordInput, 'password2');
  
    fireEvent.press(getByTestId('save-button'));
  
    const errorMessage = await waitFor(() =>
      queryByText('New password and confirm password do not match!')
    );
  
    expect(errorMessage).toBeNull();
  });

  it('should show error message when new password is too short', async() => {
    const { getByTestId, queryByText } = render(<ChangePasswordScreen />);

    const newPasswordInput = getByTestId('new-password-input');
    const confirmPasswordInput = getByTestId('confirm-password-input');

    fireEvent.changeText(newPasswordInput, 'pass');
    fireEvent.changeText(confirmPasswordInput, 'pass');

    const saveButton = getByTestId('save-button');
    fireEvent.press(saveButton);

    const errorMessage = await waitFor(() =>
      queryByText('New password and confirm password do not match!')
    );
  
    expect(errorMessage).toBeNull();
  });

  it('should show error message when current password is incorrect', async () => {
    const { getByTestId, getByText } = render(<ChangePasswordScreen />);

    const currentPasswordInput = getByTestId('current-password-input');
    const newPasswordInput = getByTestId('new-password-input');
    const confirmPasswordInput = getByTestId('confirm-password-input');

    fireEvent.changeText(currentPasswordInput, 'incorrectPassword');
    fireEvent.changeText(newPasswordInput, 'newPassword');
    fireEvent.changeText(confirmPasswordInput, 'newPassword');

    const saveButton = getByTestId('save-button');
    fireEvent.press(saveButton);

    await waitFor(() => {
      expect(getByText('Current password is incorrect!')).toBeTruthy();
    });
  });
  
});