import Doc from "../doc";
import { contato, responsavel } from "@/lib/base";

export default function Termos() {
  return (
    <Doc
      title="Termos de Uso"
      parts={[
        [
          "O serviço",
          `O Desva, mantido por ${responsavel}, é uma plataforma destinada a auxiliar na organização de tarefas, disponibilizar orientações, informações e links úteis para facilitar atividades do cotidiano. O Desva não é órgão público, escritório de advocacia, instituição financeira ou estabelecimento de saúde, nem substitui a orientação de profissionais habilitados.`
        ],

        [
          "Cadastro e idade",
          "A conta é criada no primeiro acesso com um nome de usuário ainda não utilizado. O usuário é responsável por manter suas credenciais de acesso em sigilo. As senhas não são disponibilizadas em formato legível nem podem ser recuperadas pelo responsável pela plataforma. Menores de 18 anos devem utilizar o serviço sob a supervisão de um responsável legal. O acesso à Desva IA está sujeito às restrições etárias e às condições estabelecidas pelos provedores de inteligência artificial utilizados."
        ],

        [
          "Regras de uso",
          "Não utilize o Desva para atividades ilegais, atacar, explorar ou sobrecarregar o sistema, acessar contas de terceiros sem autorização, criar contas em massa, distribuir conteúdo malicioso ou armazenar conteúdo de terceiros sem os respectivos direitos ou autorização."
        ],

        [
          "Limitações da IA",
          "As respostas produzidas por inteligência artificial podem conter erros, informações incompletas ou desatualizadas. O usuário deve conferir prazos, valores, requisitos e procedimentos diretamente nas fontes oficiais antes de tomar decisões ou realizar qualquer ação. O Desva não garante a exatidão absoluta das respostas geradas por IA."
        ],

        [
          "Serviços de terceiros",
          "Portais externos, GitHub, Vercel, Google e demais serviços integrados possuem termos, políticas e condições próprias. O uso desses serviços poderá estar sujeito a limites, alterações de disponibilidade e eventuais cobranças previstas por seus respectivos fornecedores. Quando o usuário fornecer ou utilizar credenciais próprias em serviços externos, será responsável por observar as condições aplicáveis. O Desva não executa solicitações em órgãos públicos ou empresas em nome do usuário, salvo quando uma integração específica permitir expressamente essa funcionalidade."
        ],

        [
          "Disponibilidade",
          "O Desva é disponibilizado gratuitamente, podendo apresentar falhas, interrupções, períodos de manutenção, atualizações ou alterações de funcionalidades. Embora sejam adotadas medidas para preservar a disponibilidade e a integridade das informações, não existe garantia de funcionamento ininterrupto. O usuário é orientado a manter cópias de informações importantes sempre que possível. Esta disposição não exclui responsabilidades que não possam ser afastadas pela legislação aplicável."
        ],

        [
          "Propriedade intelectual",
          "A marca, identidade visual, código, estrutura e conteúdos originais do Desva pertencem ao respectivo responsável ou aos seus legítimos titulares, sendo vedada sua reprodução ou exploração sem autorização, ressalvadas as permissões legais. As informações e os conteúdos fornecidos pelo usuário continuam sendo de sua titularidade, observadas as licenças e autorizações necessárias para sua utilização na plataforma."
        ],

        [
          "Suspensão e encerramento",
          "Contas utilizadas em desacordo com estes Termos poderão ser suspensas ou encerradas, mediante avaliação das circunstâncias e observância da legislação aplicável. O usuário poderá solicitar a exclusão de sua conta e de seus dados por meio das funcionalidades disponibilizadas nas Configurações ou pelos canais de contato do Desva, respeitadas as hipóteses legais de conservação de informações."
        ],

        [
          "Alterações, legislação e contato",
          `Estes Termos poderão ser atualizados sempre que necessário. Alterações relevantes serão informadas ao usuário, podendo ser solicitado novo aceite antes da continuidade da utilização de determinadas funcionalidades. Aplica-se a legislação brasileira, respeitados os direitos do consumidor e as regras de competência do foro previstas em lei. Contato: ${contato}.`
        ],

        [
          "Compreensão dos riscos digitais",
          "Ao utilizar o DESVA, o usuário declara estar ciente de que serviços digitais conectados à internet estão sujeitos a riscos tecnológicos e de segurança. Nenhum sistema pode ser considerado absolutamente imune a invasões, vulnerabilidades, ataques cibernéticos ou outras ações maliciosas de terceiros. A existência de mecanismos de proteção não representa garantia de invulnerabilidade ou de inexistência de incidentes."
        ],

        [
          "Segurança da informação",
          "O DESVA compromete-se a adotar medidas técnicas e administrativas de segurança compatíveis com a natureza das informações tratadas, com o objetivo de proteger os dados contra acessos não autorizados, perda, alteração, destruição, divulgação ou qualquer forma de tratamento inadequado ou ilícito. Essas medidas poderão incluir criptografia, controles de acesso, mecanismos de autenticação, verificações de integridade, monitoramento e outras tecnologias de proteção, conforme efetivamente implementadas na plataforma."
        ],

        [
          "Ataques cibernéticos e ações de terceiros",
          "O usuário reconhece que poderão ocorrer incidentes decorrentes de ações externas e independentes da atuação do DESVA, incluindo ataques realizados por hackers, grupos criminosos, exploração de vulnerabilidades, comprometimento de provedores de infraestrutura, falhas em serviços externos e acessos indevidos praticados por terceiros."
        ],

        [
          "Limitação de responsabilidade por incidentes de segurança",
          `O DESVA não será responsabilizado por vazamentos, acessos indevidos, perdas ou comprometimentos de dados quando ficar demonstrado que o incidente decorreu exclusivamente de ato de terceiro ou de outra hipótese legal de exclusão de responsabilidade, sem contribuição de falha ou descumprimento de obrigação atribuível ao responsável pela plataforma.

Essa limitação não representa uma isenção geral de responsabilidade por ataques cibernéticos, nem afasta a responsabilidade do DESVA quando houver falha de segurança, omissão, tratamento irregular ou descumprimento de obrigações legais que tenha contribuído para o incidente.

A eventual responsabilidade será apurada considerando as circunstâncias concretas, a participação dos agentes envolvidos e as disposições da legislação brasileira, especialmente as hipóteses previstas na Lei Geral de Proteção de Dados Pessoais (LGPD).`
        ],

        [
          "Responsabilidades do usuário pela segurança",
          "O usuário deve manter suas credenciais de acesso em sigilo, evitar o compartilhamento de senhas e códigos de autenticação, utilizar dispositivos de maneira responsável e comunicar ao DESVA qualquer suspeita de acesso não autorizado à sua conta. O DESVA não responderá por danos comprovadamente decorrentes exclusivamente de conduta do próprio usuário ou de terceiros, quando a exclusão de responsabilidade for admitida pela legislação aplicável."
        ],

        [
          "Comunicação e tratamento de incidentes",
          "Caso seja identificado um incidente de segurança que possa acarretar risco ou dano relevante aos titulares de dados pessoais, o DESVA adotará as medidas cabíveis para investigar o ocorrido, conter o incidente, reduzir seus impactos e cumprir as obrigações legais de comunicação à Autoridade Nacional de Proteção de Dados (ANPD) e aos titulares afetados, quando exigidas pela legislação vigente."
        ],

        [
          "Legislação de proteção de dados",
          "O tratamento de dados pessoais realizado pelo DESVA deverá observar a Lei nº 13.709/2018 (Lei Geral de Proteção de Dados Pessoais — LGPD), o Código de Defesa do Consumidor, quando aplicável, e as demais normas brasileiras pertinentes. Nenhuma disposição destes Termos poderá ser interpretada como renúncia aos direitos legalmente assegurados aos usuários ou como exclusão de responsabilidade proibida pela legislação."
        ]
      ]}
    />
  );
}
