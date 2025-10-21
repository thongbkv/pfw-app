import { JobTab } from "./JobTab";

export const ReminderTab = (props: {type?: string, item: any, triggerRefetch: any, onLoadDone: (data: any, type: string) => void}) => {
  const { type, item, triggerRefetch, onLoadDone } = props;
  return <JobTab type={type} item={item} triggerRefetch={triggerRefetch} isReminder={true} onLoadDone={onLoadDone} />;
}