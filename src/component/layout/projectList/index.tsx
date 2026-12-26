'use client';

import { useIsMobileScreen } from '@/app/hooks/useIsMobileScreen';
import { normalizeProject } from '@/app/utils/normalizer/project.normalizer';
import { normalizeTitle } from '@/app/utils/normalizer/title.normalizer';
import { useVisibilityObserver } from '@/app/utils/observer/visibility.observer';
import Card from '@/component/ui/card';
import RetryButton from '@/component/ui/retryButton';
import { useI18n } from '@/i18n/i18nContext';
import { ProjectList as ProjectListItem } from '@/types/api/project.type';
import { useRef, useState } from 'react';
import './style.css';

type ProjectListProps = {
  projects: ProjectListItem[] | null;
  hasError?: boolean;
};

export default function ProjectList({ projects, hasError }: ProjectListProps) {
  const { t } = useI18n();
  const isMobileScreen = useIsMobileScreen();
  const [visibleProjectIds, setVisibleProjectIds] = useState<number[]>([]);
  const projectContainerRef = useRef<HTMLDivElement>(null);
  const className = 'project-list';

  useVisibilityObserver({
    containerRef: projectContainerRef,
    itemSelector: `.${className}-project-content`,
    datasetKey: 'projectId',
    setVisibleIds: setVisibleProjectIds,
    dependencies: [projects],
  });

  if (hasError || !projects || projects.length === 0) {
    return (
      <div className={`${className}`}>
        <h1>{normalizeTitle(t, 'projects.title')}</h1>
        <div className={`${className}-container is-loading`}>
          <p role={hasError ? 'alert' : undefined}>
            {t(hasError ? 'projects.error' : 'projects.empty')}
          </p>
          {hasError ? <RetryButton label={t('home.unavailable.retry')} /> : null}
        </div>
      </div>
    );
  }

  return (
    <div className={`${className}`}>
      <h1>{normalizeTitle(t, 'projects.title')}</h1>
      <div className={`${className}-container`} ref={projectContainerRef}>
        {projects.map((project: ProjectListItem) => (
          <Card
            key={project.id}
            className={`${className}-project clickable`}
            normalizer={normalizeProject(
              project,
              t,
              `${className}-project`,
              true,
              isMobileScreen,
              'h2',
            )}
            visible={visibleProjectIds}
            visibleId={project.id}
          />
        ))}
      </div>
    </div>
  );
}
