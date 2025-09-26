import { JobTab } from "./JobTab";

export const ReminderTab = (props: {type?: string, item: any, triggerRefetch: any}) => {
  const { type, item, triggerRefetch } = props;
  return <JobTab type={type} item={item} triggerRefetch={triggerRefetch} isReminder={true} />;
}