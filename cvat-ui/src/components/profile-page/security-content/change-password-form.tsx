// Copyright (C) 2020-2022 Intel Corporation
//
// SPDX-License-Identifier: MIT

import React from 'react';
import { useTranslation } from 'react-i18next';

import Form from 'antd/lib/form';
import { LockOutlined } from '@ant-design/icons';
import Button from 'antd/lib/button';
import Input from 'antd/lib/input';
import { Row } from 'antd/lib/grid';

import { ChangePasswordData } from 'reducers';
import { validateConfirmation, validatePassword } from 'components/register-page/register-form';

interface Props {
    onSubmit(loginData: ChangePasswordData): void;
    onCancel(): void;
}

function ChangePasswordFormComponent({ onSubmit, onCancel }: Props): JSX.Element {
    const { t } = useTranslation();
    return (
        <Form onFinish={onSubmit} className='cvat-change-password-form'>
            <Form.Item
                hasFeedback
                name='oldPassword'
                rules={[
                    {
                        required: true,
                        message: t('changePassword.pleaseInputCurrentPassword'),
                    },
                ]}
            >
                <Input.Password
                    autoComplete='current-password'
                    prefix={<LockOutlined style={{ color: 'rgba(0, 0, 0, 0.25)' }} />}
                    placeholder={t('changePassword.currentPassword')}
                />
            </Form.Item>

            <Form.Item
                hasFeedback
                name='newPassword1'
                rules={[
                    {
                        required: true,
                        message: t('changePassword.pleaseInputNewPassword'),
                    },
                    validatePassword,
                ]}
            >
                <Input.Password
                    autoComplete='new-password'
                    prefix={<LockOutlined style={{ color: 'rgba(0, 0, 0, 0.25)' }} />}
                    placeholder={t('changePassword.newPassword')}
                />
            </Form.Item>

            <Form.Item
                hasFeedback
                name='newPassword2'
                dependencies={['newPassword1']}
                rules={[
                    {
                        required: true,
                        message: t('changePassword.pleaseConfirmNewPassword'),
                    },
                    validateConfirmation('newPassword1', t),
                ]}
            >
                <Input.Password
                    autoComplete='new-password'
                    prefix={<LockOutlined style={{ color: 'rgba(0, 0, 0, 0.25)' }} />}
                    placeholder={t('changePassword.confirmNewPassword')}
                />
            </Form.Item>

            <Form.Item>
                <Row justify='end'>
                    <Button
                        className='cvat-change-password-cancel-button'
                        onClick={onCancel}
                    >
                        {t('changePassword.cancel')}
                    </Button>
                    <Button
                        type='primary'
                        htmlType='submit'
                        className='cvat-change-password-form-button'
                    >
                        {t('changePassword.submit')}
                    </Button>
                </Row>
            </Form.Item>
        </Form>
    );
}

export default React.memo(ChangePasswordFormComponent);
