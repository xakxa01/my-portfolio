import '@/styles/components/skills.css'
import { TSkillIcon } from "@/shared/types";

const SkillComponent = (array: TSkillIcon[]) => (
	<div className='skills__container'>
		<div className='skills__containerIcons'>
			{array.map((Skill) => (
				<span className='skills__icon' key={Skill.name}>
					<Skill size={100} />
				</span>
			))}
		</div>
	</div>
)

export default SkillComponent;
