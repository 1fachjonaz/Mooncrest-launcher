import { useState } from "react";
import { version } from "../../../package.json";
import { Page, PageHeader, Section } from "../../design/Page";
import { Segmented } from "../../design/Segmented";
import { updatePreferences, usePreferences, type Preferences } from "../../lib/preferences";
import { useStrings } from "../../lib/strings";

export function SettingsPage() {
  const s = useStrings();
  const preferences = usePreferences();
  const [saveFailed, setSaveFailed] = useState(false);
  const change = (next: Partial<Preferences>) => setSaveFailed(!updatePreferences(next));

  return (
    <Page>
      <PageHeader title={s.settings.title} />
      <div className="border-b border-line">
        <Segmented
          label={s.settings.language}
          hint={s.settings.languageHint}
          value={preferences.language}
          options={[
            { value: "de", label: "Deutsch" },
            { value: "en", label: "English" },
          ]}
          onChange={(language) => change({ language })}
        />
        <Segmented
          label={s.settings.motion}
          hint={s.settings.motionHint}
          value={preferences.motion}
          options={[
            { value: "system", label: s.settings.motionSystem },
            { value: "reduced", label: s.settings.motionReduced },
          ]}
          onChange={(motion) => change({ motion })}
        />
      </div>
      {saveFailed && <p role="alert" className="mt-4 text-accent">{s.settings.saveFailed}</p>}

      <Section title={s.settings.about}>
        <dl className="flex justify-between border-y border-line py-5">
          <dt className="text-muted">{s.settings.version}</dt>
          <dd className="font-medium tabular-nums">{version}</dd>
        </dl>
      </Section>
    </Page>
  );
}
