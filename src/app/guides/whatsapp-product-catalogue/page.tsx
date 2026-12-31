import Lesson,{lessonMeta} from "../Lesson";

export const metadata=lessonMeta("catalogue");
export default function Page(){
  return <Lesson topic="catalogue"/>;
}
