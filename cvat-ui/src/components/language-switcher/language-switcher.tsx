// Copyright (C) CVAT-Koten
// SPDX-License-Identifier: MIT

import React, { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import Select from 'antd/lib/select';
import CVATTooltip from 'components/common/cvat-tooltip';

function LanguageSwitcher(): JSX.Element {
    const { i18n, t } = useTranslation();

    const handleChange = useCallback((lang: string) => {
        i18n.changeLanguage(lang);
    }, [i18n]);

    return (
        <CVATTooltip overlay={t('languageSwitcher.label')}>
            <Select
                value={i18n.language?.startsWith('ja') ? 'ja' : 'en'}
                onChange={handleChange}
                size='small'
                className='cvat-language-switcher'
                options={[
                    { value: 'en', label: t('languageSwitcher.en') },
                    { value: 'ja', label: t('languageSwitcher.ja') },
                ]}
            />
        </CVATTooltip>
    );
}

export default React.memo(LanguageSwitcher);
