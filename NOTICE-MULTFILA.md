# Aviso de modificação — Multfila Studio

*Modification notice — Multfila Studio*

**Data da modificação / Date of modification:** 2026-12-05

O **Multfila Studio** é uma versão modificada do **OrcaSlicer v2.5.3**
(<https://github.com/OrcaSlicer/OrcaSlicer>), © SoftFever e colaboradores, que por sua vez é baseado no
Bambu Studio (Bambu Lab), no PrusaSlicer (Prusa Research) e no Slic3r (Alessandro Ranellucci e a comunidade RepRap).

Este arquivo atende à seção 5(a) da GNU Affero General Public License, versão 3 (AGPL-3.0), que exige avisos
destacados de que o trabalho foi modificado e da data relevante. Todos os avisos de direitos autorais, o arquivo
[LICENSE.txt](LICENSE.txt) e as listas de créditos originais foram preservados sem alteração.

*Multfila Studio is a modified version of OrcaSlicer v2.5.3 by SoftFever and contributors. This file is the
prominent modification notice required by AGPL-3.0 section 5(a). All original copyright notices, LICENSE.txt and
credit lists are preserved unchanged.*

## Modificações em relação ao OrcaSlicer v2.5.3 / Changes relative to OrcaSlicer v2.5.3

1. **Marca / Branding** — nome exibido alterado para "Multfila Studio"; nome do aplicativo, pasta de configuração e
   identificador do pacote macOS (`com.multfila.studio`) alterados; ícones, logotipos e telas de abertura
   substituídos pela arte Multfila. O logotipo da orca não é usado como marca do Multfila Studio.
   Identificadores internos, namespaces, nomes de arquivos de código e chaves de configuração/protocolo com prefixo
   "Orca" (por exemplo `orca_*`, `OrcaFilamentLibrary`, o fornecedor "OrcaSlicer" em metadados 3MF e perfis) foram
   mantidos para preservar a compatibilidade com projetos e perfis.
2. **Cores / Colors** — cor de destaque do tema trocada do verde-azulado do OrcaSlicer (#009688) para o verde
   Multfila (#3B9C32 e tons derivados); no modo escuro, o destaque é #3FAB35.
3. **Perfis de filamento Multfila / Bundled Multfila filament profiles** — inclusão de um conjunto de perfis de
   filamento Multfila (valores iniciais derivados dos perfis de referência equivalentes da biblioteca do OrcaSlicer).
   A marca de impressoras "Multfila" (`resources/profiles/Multfila`) traz a impressora "Multfila 01", cujas
   configurações de máquina e de processo são uma cópia dos perfis da Sovol SV08 MAX do OrcaSlicer (mesa de
   500 x 500 x 500 mm, Klipper), com os filamentos Multfila como padrão.
4. **Assistente de configuração / Setup wizard defaults** — os perfis Multfila aparecem e vêm selecionados por padrão.
5. **Verificação de atualizações / Update-check URL** — a verificação de novas versões aponta para as versões do
   Multfila Studio em <https://github.com/leoaalvsufg/MultfilaStudio> em vez das versões do OrcaSlicer.
   A sincronização remota de perfis (OTA) com os servidores do OrcaSlicer foi desativada; os perfis passam a ser
   atualizados junto com as versões do Multfila Studio. O filamento padrão de uma impressora recém-adicionada é o
   "Multfila PLA" quando compatível.
   Os recursos de nuvem são exibidos como "Multfila Cloud" e estão desligados (`MULTFILA_CLOUD_ENABLED 0`): o
   aplicativo não faz login nem abre o serviço de nuvem do OrcaSlicer, e informa que a nuvem ainda não está disponível.
   Na lista de regiões, a opção "Outras" é exibida como "Brasil" (o valor interno não mudou).
6. **Créditos e licença / Credits and license** — janela "Sobre" e janela "Informações de licença" passam a exibir o
   Multfila Studio, mantendo todos os créditos do OrcaSlicer e das bibliotecas de terceiros, com o aviso de
   modificação e o link para o código-fonte.
7. **Documentação / Documentation** — README reescrito para o Multfila Studio (o README original do OrcaSlicer foi
   mantido em seção própria), e este arquivo de aviso.
8. **CI / Integração contínua** — workflows do GitHub Actions ajustados para gerar as builds do Multfila Studio a
   partir do fork <https://github.com/leoaalvsufg/MultfilaStudio>.

## Licença / License

O Multfila Studio, incluindo as modificações listadas acima, é distribuído sob a **GNU Affero General Public
License, versão 3** — veja [LICENSE.txt](LICENSE.txt). Componentes de terceiros mantêm suas próprias licenças, conforme
indicado no código-fonte e na janela "Informações de licença" do aplicativo.

*Multfila Studio, including the modifications listed above, is distributed under the GNU Affero General Public
License, version 3. Third-party components keep their own licenses.*

## Disponibilidade do código-fonte / Source availability

O código-fonte correspondente completo de cada versão do Multfila Studio distribuída em forma executável está
disponível publicamente, sem custo, em:

**<https://github.com/leoaalvsufg/MultfilaStudio>**

Cada versão publicada em *Releases* corresponde a uma tag/commit desse repositório (AGPL-3.0, seção 6(d)).
O Multfila Studio é um aplicativo de desktop e não é oferecido para interação remota pela rede; portanto a
obrigação adicional da seção 13 da AGPL-3.0 não se aplica à forma como ele é distribuído.

*The complete corresponding source code of every Multfila Studio binary is publicly available at no charge at the
repository above (AGPL-3.0 section 6(d)). Multfila Studio is a desktop application not offered for remote network
interaction, so AGPL-3.0 section 13 does not apply to how it is distributed.*

## Marcas / Trademarks

"OrcaSlicer" e o logotipo da orca pertencem aos seus autores. O Multfila Studio não é afiliado, patrocinado nem
endossado pelo projeto OrcaSlicer. "Multfila" e o logotipo Multfila são marcas da Multfila.

*The OrcaSlicer name and logo belong to their authors. Multfila Studio is not affiliated with or endorsed by the
OrcaSlicer project.*

## Direitos autorais / Copyright

- OrcaSlicer © SoftFever e colaboradores — AGPL-3.0
- Bambu Studio © Bambu Lab; PrusaSlicer © Prusa Research; Slic3r © Alessandro Ranellucci e colaboradores — AGPL-3.0
- **Modificações © 2026 Multfila** — GNU AGPL-3.0
