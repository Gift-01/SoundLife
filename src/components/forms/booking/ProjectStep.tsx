import { AudioFilePicker } from "@/components/forms/AudioFilePicker";
import { FormField, selectSize, textareaSize } from "@/components/forms/FormField";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { timelines } from "@/data/booking";
import { getService } from "@/data/services";
import type { BookingStepProps } from "@/types/booking";

type ProjectStepProps = BookingStepProps & {
  files: File[];
  onFilesChange: (files: File[]) => void;
};

export function ProjectStep(props: ProjectStepProps) {
  const { values, errors, onChange, files, onFilesChange } = props;

  return (
    <div className="grid gap-8">
      <FormField
        label="Project description"
        hint="For example: the style of music, the event and venue, or the space that needs a system."
        error={errors.description}
      >
        {(control) => (
          <Textarea
            {...control}
            className={textareaSize}
            value={values.description}
            onChange={(event) => onChange({ description: event.target.value })}
          />
        )}
      </FormField>
      <FormField label="Preferred timeline" error={errors.timeline}>
        {(control) => (
          <NativeSelect
            {...control}
            className={selectSize}
            value={values.timeline}
            onChange={(event) => onChange({ timeline: event.target.value })}
          >
            <NativeSelectOption value="">Choose a timeline</NativeSelectOption>
            {timelines.map((timeline) => (
              <NativeSelectOption key={timeline} value={timeline}>
                {timeline}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        )}
      </FormField>
      {getService(values.serviceId)?.acceptsAudio && (
        <AudioFilePicker files={files} onChange={onFilesChange} />
      )}
    </div>
  );
}
