import { AudioFilePicker } from "@/components/forms/AudioFilePicker";
import { FormField, inputSize, textareaSize } from "@/components/forms/FormField";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { getService } from "@/data/services";
import type { BookingStepProps } from "@/types/booking";

type ProjectStepProps = BookingStepProps & {
  files: File[];
  onFilesChange: (files: File[]) => void;
};

export function ProjectStep(props: ProjectStepProps) {
  const { values, errors, onChange, files, onFilesChange } = props;
  const isInstant = values.path === "instant";

  return (
    <div className="grid gap-8">
      <FormField
        label="Project description"
        hint="For example: how many songs and their style, the event and venue, or the space that needs a system."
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
      <div className="grid gap-8 sm:grid-cols-2">
        <FormField
          label="Preferred completion date"
          hint="We will confirm whether this date is possible."
          required={isInstant}
          error={errors.preferredDate}
        >
          {(control) => (
            <Input
              {...control}
              type="date"
              className={inputSize}
              value={values.preferredDate}
              onChange={(event) => onChange({ preferredDate: event.target.value })}
            />
          )}
        </FormField>
        {!isInstant && (
          <FormField
            label="Estimated budget"
            hint="Include the currency: Naira or US Dollars."
            required={false}
          >
            {(control) => (
              <Input
                {...control}
                className={inputSize}
                value={values.budget}
                onChange={(event) => onChange({ budget: event.target.value })}
              />
            )}
          </FormField>
        )}
      </div>
      <FormField
        label="Reference links"
        hint="Songs, videos or folders that show what you want. Put one link on each line."
        required={false}
        error={errors.referenceLinks}
      >
        {(control) => (
          <Textarea
            {...control}
            className={textareaSize}
            value={values.referenceLinks}
            onChange={(event) => onChange({ referenceLinks: event.target.value })}
          />
        )}
      </FormField>
      {getService(values.serviceId)?.acceptsAudio && (
        <AudioFilePicker files={files} onChange={onFilesChange} />
      )}
    </div>
  );
}
